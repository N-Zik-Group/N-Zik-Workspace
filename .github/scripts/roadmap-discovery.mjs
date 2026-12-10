// Discovery checkpoints belong to the successful reconciliation snapshot, never to a partial scan.
function timestamp(value) {
  if (typeof value !== 'string' || !Number.isFinite(Date.parse(value))) {
    throw new Error('Invalid roadmap discovery timestamp');
  }
  return Date.parse(value);
}

export function discoveryState(previous, now) {
  const start = timestamp(now);
  if (!previous) return { since: now, watermark: now };
  const since = timestamp(previous.since);
  const watermark = timestamp(previous.watermark);
  if (since > watermark || watermark > start) throw new Error('Invalid roadmap discovery checkpoint');
  return { since: previous.since, watermark: now };
}

async function scan(api, repo, states, cutoff, visit) {
  const cursors = new Set();
  const seen = new Set();
  let cursor = null;
  for (;;) {
    const connection = await api.pullRequestsPage(repo, states, cursor);
    if (!Array.isArray(connection?.nodes) || typeof connection.pageInfo?.hasNextPage !== 'boolean') {
      throw new Error('Missing pull request discovery connection');
    }
    let belowCutoff = false;
    for (const candidate of connection.nodes) {
      if (!candidate || candidate.__typename !== 'PullRequest' ||
          candidate.repository?.nameWithOwner !== repo || !candidate.id ||
          !Number.isInteger(candidate.number) || candidate.number <= 0 ||
          !states.includes(candidate.state)) throw new Error('Invalid discovered pull request');
      const updated = timestamp(candidate.updatedAt);
      if (cutoff !== null && updated < cutoff) { belowCutoff = true; continue; }
      if (seen.has(candidate.id)) continue;
      seen.add(candidate.id);
      await visit(candidate);
    }
    if (belowCutoff || !connection.pageInfo.hasNextPage) return;
    const next = connection.pageInfo.endCursor;
    if (!next || cursors.has(next)) throw new Error('Invalid discovery pagination cursor');
    cursors.add(next);
    cursor = next;
  }
}

export async function discoverPullRequests(api, { repo, previous, now }, recover) {
  const next = discoveryState(previous, now);
  const failures = [];
  const recoverCandidate = async candidate => {
    try {
      await recover(candidate);
    } catch (error) {
      failures.push(`#${candidate.number}: ${error.message}`);
    }
  };
  await scan(api, repo, ['OPEN'], null, recoverCandidate);
  // The first successful scan seeds a floor. It must not import arbitrary closed history.
  if (previous) {
    await scan(api, repo, ['CLOSED', 'MERGED'], timestamp(previous.watermark), async candidate => {
      if (timestamp(candidate.closedAt) >= timestamp(next.since)) await recoverCandidate(candidate);
    });
  }
  if (failures.length) throw new Error(`Pull request recovery failed: ${failures.join('; ')}`);
  return next;
}
