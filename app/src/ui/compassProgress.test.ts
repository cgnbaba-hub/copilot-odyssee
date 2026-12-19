import { ContentBundle, LearningModule } from '../core/content/types';
import { initialState } from '../core/progress/state';
import { Game } from './GameContext';
import { compassProgress } from './progressHelpers';

const text = { de: 'x', en: 'x' };
function module(id: string, order: number, core: boolean, minutes: number): LearningModule {
  return {
    id,
    island: 'a',
    order,
    version: '1.0.0',
    owner: 't',
    status: 'active',
    title: text,
    summary: text,
    estimatedMinutes: minutes,
    core,
    blocks: [{ type: 'briefing', id: 'b' + id, title: text, body: text }]
  };
}
const content: ContentBundle = {
  islands: [{ id: 'a', order: 1, license: 'basic', name: text, tool: text, summary: text, motif: text, map: { x: 0, y: 0 }, color: '#000000' }],
  modules: [module('m1', 1, true, 10), module('m2', 2, false, 100), module('m3', 3, true, 5)],
  exams: []
};

function gameWith(done: string[]): Game {
  const player = initialState('de');
  done.forEach((id) => {
    player.modules[id] = { started: 1, completed: 1, inProgress: false };
  });
  return { content, player, showDrafts: false } as unknown as Game;
}

describe('compassProgress', () => {
  it('counts only core stages and sums their minutes', () => {
    const result = compassProgress(gameWith([]));
    expect(result).toMatchObject({ done: 0, total: 2, minutes: 15 });
    expect(result.next && result.next.module.id).toBe('m1');
  });

  it('counts partial progress and points to the next open stage', () => {
    const result = compassProgress(gameWith(['m1', 'm2']));
    expect(result).toMatchObject({ done: 1, total: 2 });
    expect(result.next && result.next.module.id).toBe('m3');
  });

  it('has no next stage when all core stages are done', () => {
    const result = compassProgress(gameWith(['m1', 'm3']));
    expect(result).toMatchObject({ done: 2, total: 2 });
    expect(result.next).toBeUndefined();
  });
});
