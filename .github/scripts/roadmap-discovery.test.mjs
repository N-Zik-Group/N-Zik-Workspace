import assert from 'node:assert/strict';
import test from 'node:test';
import { discoveryState, discoverPullRequests } from './roadmap-discovery.mjs';
import { GitHub, handleEvent, reconcile } from './roadmap.mjs';
import { central, desktop, project, silent, item, card, fixture, connection, response } from './roadmap-test-helpers.mjs';

const since = '2026-12-10T10:00:00Z';
const watermark = '2026-12-10T11:00:00Z';
const now = '2026-12-10T12:00:00Z';
const checkpoint = { since, watermark };
const pr = (number, state = 'OPEN', updatedAt = now, closedAt = now) => ({
  ...item(number, { kind: 'PullRequest', state }), updatedAt, closedAt: state === 'OPEN' ? null : closedAt,
});
const run = (api, previous, options = {}) => reconcile(api, { repo: central, previous, now, ...options }, silent);

test('legacy checkpoints seed a floor, scan every open page and skip historical closed PRs', async () => {
  const calls = [];
  const recovered = [];
  const api = { pullRequestsPage: async (repo, states, cursor) => {
    calls.push([repo, states, cursor]);
    return cursor ? connection([pr(2, 'OPEN', since)]) : connection([pr(1)], 'next');
  } };
  const next = await discoverPullRequests(api, { repo: central, now }, async value => recovered.push(value.number));
  assert.deepEqual(next, { since: now, watermark: now });
  assert.deepEqual(recovered, [1, 2]);
  assert.deepEqual(calls, [[central, ['OPEN'], null], [central, ['OPEN'], 'next']]);
});

test('closed discovery includes equal timestamps, deduplicates pages and uses the permanent closure floor', async () => {
  const recovered = [];
  const pages = [];
  const api = { pullRequestsPage: async (_repo, states, cursor) => {
    if (states[0] === 'OPEN') return connection([]);
    pages.push(cursor);
    if (!cursor) return connection([pr(1, 'MERGED'), pr(2, 'CLOSED', watermark)], 'two');
    if (cursor === 'two') return connection([pr(2, 'CLOSED', watermark), pr(3, 'MERGED', watermark, since),
      pr(4, 'CLOSED', watermark, '2026-01-01T00:00:00Z')], 'three');
    return connection([pr(5, 'MERGED', since)], 'must-not-load');
  } };
  const next = await discoverPullRequests(api, { repo: central, previous: checkpoint, now }, async value => recovered.push(value.number));
  assert.deepEqual(recovered, [1, 2, 3]);
  assert.deepEqual(pages, [null, 'two', 'three']);
  assert.deepEqual(next, { since, watermark: now });
  assert.deepEqual(checkpoint, { since, watermark });
});

test('discovery rejects malformed checkpoints, repository/type mismatches and broken pagination', async () => {
  for (const previous of [{}, { since: now, watermark: since }, { since, watermark: '2030-01-01T00:00:00Z' }]) {
    assert.throws(() => discoveryState(previous, now), /discovery/);
  }
  for (const value of [{ ...pr(1), __typename: 'Issue' }, { ...pr(1), repository: { nameWithOwner: desktop } },
    { ...pr(1), updatedAt: 'bad' }, { ...pr(1), number: 0 }]) {
    await assert.rejects(discoverPullRequests({ pullRequestsPage: async () => connection([value]) },
      { repo: central, now }, async () => {}), /discovered|timestamp/);
  }
  await assert.rejects(discoverPullRequests({ pullRequestsPage: async () => connection([], 'repeated') },
    { repo: central, now }, async () => {}), /pagination cursor/);
  await assert.rejects(discoverPullRequests({ pullRequestsPage: async () => ({}) },
    { repo: central, now }, async () => {}), /connection/);
  await assert.rejects(discoverPullRequests({ pullRequestsPage: async () => ({ nodes: [], pageInfo: {} }) },
    { repo: central, now }, async () => {}), /connection/);
});

test('discovery queries use only PR fields, caller scope, explicit state and pagination', async () => {
  const calls = [];
  const api = new GitHub('mock', { repo: central, fetcher: async (_url, { body }) => {
    const request = JSON.parse(body);
    calls.push(request.variables);
    assert.doesNotMatch(request.query, /on Issue|issueState|issueOrPullRequest/);
    assert.match(request.query, /direction: DESC/);
    assert.match(request.query, /updatedAt/);
    return response({ data: { repository: { nameWithOwner: central,
      pullRequests: connection([{ ...pr(1), pullState: 'OPEN' }]) } } });
  } });
  assert.equal((await api.pullRequestsPage(central, ['OPEN'], 'cursor')).nodes[0].state, 'OPEN');
  assert.deepEqual(calls, [{ owner: 'N-Zik-Group', repo: 'N-Zik-Theme-Store', states: ['OPEN'], cursor: 'cursor' }]);
  await assert.rejects(api.pullRequestsPage(desktop, ['OPEN'], null), /outside the caller/);
  api.fetch = async () => response({ data: { repository: { nameWithOwner: desktop } } });
  await assert.rejects(api.pullRequestsPage(central, ['OPEN'], null), /Unexpected discovery/);
});

test('missing open PRs recover once and preserve other assignees; revalidation follows a merge race', async () => {
  const subject = pr(1);
  const { api, writes, assignees } = fixture([subject]);
  assignees.set(subject.id, new Set(['other']));
  api.pullRequestsPage = async (_repo, states) => connection(states[0] === 'OPEN' ? [pr(1)] : []);
  const lookup = api.item;
  api.item = async (...args) => {
    subject.state = 'MERGED'; subject.closedAt = now;
    return lookup(...args);
  };
  const next = await run(api);
  assert.deepEqual(writes, [['assign', 1], ['add', 1], ['status', 'card-node-1', 'Done']]);
  assert.deepEqual([...assignees.get(subject.id)], ['other', 'NEVARLeVrai']);
  await run(api, next);
  assert.equal(writes.length, 3);
});

test('closed PR missed between scans recovers Done and reopened PR uses live state', async () => {
  const { api, writes } = fixture([]);
  const baseline = await run(api, undefined, { now: since });
  const merged = pr(1, 'MERGED');
  const reopened = pr(2);
  reopened.reopen.nodes = [{ id: 'reopen-2', createdAt: now }];
  api.item = async (_repo, number) => number === 1 ? merged : reopened;
  api.pullRequestsPage = async (_repo, states) => connection(states[0] === 'OPEN' ? [] : [merged, pr(2, 'CLOSED')]);
  const next = await run(api, baseline);
  assert.deepEqual(writes, [['assign', 1], ['add', 1], ['status', 'card-node-1', 'Done'],
    ['assign', 2], ['add', 2], ['status', 'card-node-2', 'In Progress']]);
  assert.deepEqual(next.discovery, { since, watermark: now });
});

test('discovery preserves archived memberships and all populated statuses', async () => {
  const subjects = [pr(1), pr(2)];
  const { api, writes } = fixture(subjects, [card(subjects[0], null, true), card(subjects[1], 'manual-option')]);
  api.item = async () => assert.fail('protected cards should not be queried again');
  api.pullRequestsPage = async () => connection(subjects);
  await run(api);
  assert.deepEqual(writes, []);
});

test('partial assignment, add and status failures retain the previous checkpoint and retry safely', async () => {
  for (const operation of ['assign', 'add', 'setStatus']) {
    const subject = pr(1, 'MERGED');
    const { api, writes, members, assignees } = fixture([subject]);
    const baseline = await run(api, undefined, { now: since });
    const original = JSON.stringify(baseline);
    api.pullRequestsPage = async (_repo, states) => connection(states[0] === 'OPEN' ? [] : [subject]);
    const perform = api[operation];
    api[operation] = async (...args) => { if (operation === 'add') await perform(...args); throw new Error('partial failure'); };
    await assert.rejects(run(api, baseline), /partial failure/);
    assert.equal(JSON.stringify(baseline), original);
    api[operation] = perform;
    await run(api, baseline);
    assert.equal(members.get(subject.id).status.optionId, 'done');
    assert.ok(assignees.get(subject.id).has('NEVARLeVrai'));
    assert.equal(writes.filter(write => write[0] === 'add').length, 1);
  }
});

test('schema resets preserve discovery metadata and empty closed cards remain retryable', async () => {
  const subject = pr(1, 'MERGED');
  const { api, members } = fixture([subject]);
  const baseline = await run(api, undefined, { now: since });
  baseline.statusSchema = 'old-schema';
  members.set(subject.id, card(subject));
  api.pullRequestsPage = async (_repo, states) => connection(states[0] === 'OPEN' ? [] : [subject]);
  const next = await run(api, baseline);
  assert.deepEqual(next.discovery, { since, watermark: now });
  assert.equal(members.get(subject.id).status.optionId, 'done');
});

test('identity changes and later-page failures fail visibly without advancing persisted state', async () => {
  const subject = pr(1);
  const { api } = fixture([subject]);
  const baseline = await run(api, undefined, { now: since });
  const before = JSON.stringify(baseline);
  api.pullRequestsPage = async (_repo, states) => connection(states[0] === 'OPEN' ? [subject] : []);
  api.item = async () => ({ ...subject, id: 'other' });
  await assert.rejects(run(api, baseline), /revalidate/);
  api.pullRequestsPage = async (_repo, _states, cursor) => {
    if (cursor) throw new Error('page failed');
    return connection([], 'next');
  };
  await assert.rejects(run(api, baseline), /page failed/);
  assert.equal(JSON.stringify(baseline), before);
});

test('a failed candidate does not block later candidates or advance the checkpoint', async () => {
  const subjects = [pr(1), pr(2)];
  const { api, members } = fixture(subjects);
  const baseline = await run(api, undefined, { now: since });
  api.pullRequestsPage = async (_repo, states) => connection(states[0] === 'OPEN' ? subjects : []);
  const assign = api.assign;
  api.assign = async subject => {
    if (subject.number === 1) throw new Error('assignment unavailable');
    await assign(subject);
  };
  await assert.rejects(run(api, baseline), /#1: assignment unavailable/);
  assert.equal(members.has(subjects[0].id), false);
  assert.equal(members.get(subjects[1].id).status.optionId, 'backlog');
  assert.equal(baseline.discovery.watermark, since);
});

test('discovery dry runs describe missing and empty cards without writes or checkpoint mutation', async () => {
  const subjects = [pr(1), pr(2, 'MERGED')];
  const { api, writes } = fixture(subjects, [card(subjects[1])]);
  const baseline = await run(api, undefined, { now: since });
  const before = JSON.stringify(baseline);
  api.pullRequestsPage = async (_repo, states) => connection(states[0] === 'OPEN' ? [subjects[0]] : [subjects[1]]);
  const logs = [];
  await reconcile(api, { repo: central, previous: baseline, dryRun: true, now }, line => logs.push(line));
  assert.match(logs.join('\n'), /Would add .*#1/);
  assert.match(logs.join('\n'), /Would set .*#2 to Done/);
  assert.deepEqual(writes, []);
  assert.equal(JSON.stringify(baseline), before);
});

test('manual merged backfill reports verified Done and is idempotent while preserving populated cards', async () => {
  const repo = 'N-Zik-Group/N-Zik';
  const subject = { ...pr(1038, 'MERGED'), repository: { nameWithOwner: repo } };
  const { api, writes, members } = fixture([subject]);
  const logs = [];
  const dispatch = { repo, event: 'workflow_dispatch', payload: {}, rawNumber: '1038' };
  await handleEvent(api, dispatch, line => logs.push(line));
  await handleEvent(api, dispatch, silent);
  assert.match(logs.join('\n'), /Verified .*#1038: Status=Done; archived=false/);
  assert.match(logs.join('\n'), /Verified NEVARLeVrai is assigned to .*#1038/);
  assert.deepEqual(writes, [['assign', 1038], ['add', 1038], ['status', 'card-node-1038', 'Done']]);
  members.get(subject.id).status.optionId = 'manual';
  await assert.rejects(handleEvent(api, dispatch, silent), /Expected an active Done card/);
  assert.equal(members.get(subject.id).status.optionId, 'manual');
  members.get(subject.id).status.optionId = 'done';
  api.isAssigned = async () => false;
  await assert.rejects(handleEvent(api, dispatch, silent), /Could not verify assignment/);
});
