import assert from 'node:assert/strict';

export const central = 'N-Zik-Group/N-Zik-Theme-Store';
export const desktop = 'N-Zik-Group/N-Zik-Desktop-Compagnon';
export const outside = 'N-Zik-Group/N-Zik-Desktop';
export const project = { id: 'project-1', field: 'status', options: { Backlogs: 'backlog', 'In Progress': 'progress', Done: 'done' } };
export const closedAt = '2026-11-15T19:00:00Z';
export const reopenedAt = '2026-11-15T19:15:00Z';
export const silent = () => {};

export function item(number, { repo = central, kind = 'Issue', state = 'OPEN' } = {}) {
  return {
    __typename: kind, id: `node-${number}`, number, state,
    closedAt: state === 'OPEN' ? null : closedAt,
    repository: { nameWithOwner: repo },
    reopen: { nodes: [] },
  };
}

export function card(content, status = null, isArchived = false, projectId = project.id) {
  return { content, status: { optionId: status }, isArchived, id: `card-${content.id}`, project: { id: projectId } };
}

export function fixture(items, cards = []) {
  const writes = [];
  const members = new Map(cards.map(value => [value.content.id, value]));
  const edges = new Map();
  const assignees = new Map();
  const api = {
    project: async () => project,
    pullRequestsPage: async () => connection([]),
    item: async (repo, number) => items.find(value => value.number === number && value.repository.nameWithOwner === repo),
    cardFor: async (_project, id) => members.get(id),
    board: async () => [...members.values()],
    relationships: async content => edges.get(content.id) ?? { children: [], links: [] },
    activeLinks: async content => edges.get(content.id)?.links ?? [],
    isAssigned: async content => assignees.get(content.id)?.has('NEVARLeVrai') ?? false,
    add: async (target, content) => {
      assert.equal(target, project.id);
      writes.push(['add', content.number]);
      members.set(content.id, card(content));
    },
    assign: async content => {
      const people = assignees.get(content.id) ?? new Set();
      if (!people.has('NEVARLeVrai')) {
        writes.push(['assign', content.number]);
        people.add('NEVARLeVrai');
      }
      assignees.set(content.id, people);
    },
    setStatus: async (target, id, status) => {
      assert.equal(target, project);
      writes.push(['status', id, status]);
      const value = [...members.values()].find(member => member.id === id);
      value.status.optionId = project.options[status];
    },
    close: async content => {
      writes.push(['close', content.number, 'COMPLETED']);
      content.state = 'CLOSED';
    },
  };
  return { api, writes, members, edges, assignees };
}

export const  connection = (nodes, endCursor = null) => ({ nodes, pageInfo: { endCursor, hasNextPage: endCursor !== null } });
export const  response = value => new Response(JSON.stringify(value));
