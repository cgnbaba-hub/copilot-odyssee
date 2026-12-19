import { moduleLicense, modulesOfIsland, sortedIslands } from '../core/content/bundle';
import { Area, Island, LearningModule, License, PromptTemplate } from '../core/content/types';
import { examFor, examOpen, examPassed } from '../core/progress/exam';
import { moduleStatus } from '../core/progress/state';
import { Game } from './GameContext';

export interface IslandProgress {
  /** Stages completed, plus one for a passed exam. */
  completed: number;
  /** Stages, plus one when the island has an exam. */
  total: number;
  /** The island has an exam that is not passed yet. */
  examPending: boolean;
}

/** Progress on an island; the exam counts as its last step, so «done» means stages and exam. */
export function islandProgress(game: Game, islandId: string): IslandProgress {
  const modules = modulesOfIsland(game.content, islandId, { showDrafts: game.showDrafts });
  const hasExam = modules.length > 0 && !!examFor(game.content, islandId);
  const passed = examPassed(game.player, islandId);
  return {
    completed: modules.filter((m) => moduleStatus(game.player, m) === 'completed').length + (hasExam && passed ? 1 : 0),
    total: modules.length + (hasExam ? 1 : 0),
    examPending: hasExam && !passed
  };
}

/** An island whose stages are all done but whose exam is still open, along the route; the start screen offers it. */
export function pendingExam(game: Game): Island | undefined {
  const filter = { showDrafts: game.showDrafts };
  return sortedIslands(game.content).filter(
    (island) => !isPreview(game, island) && !examPassed(game.player, island.id) && examOpen(game.content, game.player, island.id, filter)
  )[0];
}

/** Whether the player's licence covers content of the given licence tier. */
export function licenseCovers(game: Game, license: License): boolean {
  return license === 'basic' || game.player.profile.license === 'premium';
}

/** Premium islands are a preview for everyone without the add-on licence. */
export function isPreview(game: Game, island: Island): boolean {
  return !licenseCovers(game, island.license);
}

export function isModulePreview(game: Game, module: LearningModule): boolean {
  return !licenseCovers(game, moduleLicense(game.content, module));
}

export interface NextStage {
  island: Island;
  module: LearningModule;
  /** The player already started this stage. */
  resume: boolean;
}

/**
 * The stage the start screen offers: one already started, otherwise the
 * first open stage along the route that the player's licence covers.
 */
export function nextStage(game: Game, excludeModuleId?: string): NextStage | undefined {
  const filter = { showDrafts: game.showDrafts };
  const candidates: NextStage[] = [];
  sortedIslands(game.content).forEach((island) => {
    if (isPreview(game, island)) return;
    modulesOfIsland(game.content, island.id, filter).forEach((module) => {
      const status = moduleStatus(game.player, module);
      if (status !== 'completed' && module.id !== excludeModuleId && !isModulePreview(game, module)) candidates.push({ island, module, resume: status === 'inProgress' });
    });
  });
  // A stage already begun comes first, then the compass course, then the rest of the route.
  return candidates.filter((c) => c.resume)[0] || candidates.filter((c) => !!c.module.core)[0] || candidates[0];
}

/** The stages of the compass course the player can play, in route order. */
export function compassStages(game: Game): { island: Island; module: LearningModule }[] {
  const filter = { showDrafts: game.showDrafts };
  const stages: { island: Island; module: LearningModule }[] = [];
  sortedIslands(game.content).forEach((island) => {
    if (isPreview(game, island)) return;
    modulesOfIsland(game.content, island.id, filter).forEach((module) => {
      if (module.core && !isModulePreview(game, module)) stages.push({ island, module });
    });
  });
  return stages;
}

export interface CompassProgress {
  done: number;
  total: number;
  minutes: number;
  /** The first compass stage not completed yet, in route order; none when all are done. */
  next?: { island: Island; module: LearningModule };
}

export function compassProgress(game: Game): CompassProgress {
  const stages = compassStages(game);
  return {
    done: stages.filter((s) => moduleStatus(game.player, s.module) === 'completed').length,
    total: stages.length,
    minutes: stages.reduce((sum, s) => sum + s.module.estimatedMinutes, 0),
    next: stages.filter((s) => moduleStatus(game.player, s.module) !== 'completed')[0]
  };
}

/** Rough time for all stages of an island. */
export function islandMinutes(game: Game, islandId: string): number {
  return modulesOfIsland(game.content, islandId, { showDrafts: game.showDrafts }).reduce((sum, m) => sum + m.estimatedMinutes, 0);
}

/** First island on the route that still has open stages and is not a preview. */
export function nextStop(game: Game): Island | undefined {
  const stage = nextStage(game);
  return stage ? stage.island : undefined;
}

/** The player's field of work, if chosen and still part of the content. */
export function playerArea(game: Game): Area | undefined {
  const id = game.player.profile.area;
  return (game.content.areas || []).filter((a) => a.id === id)[0];
}

/**
 * Prompt templates for an area plus the general ones (all templates when no
 * area is given). Those the player's Copilot covers come first, and within
 * them the ones made for the area.
 */
export function templatesFor(game: Game, areaId: string | undefined): PromptTemplate[] {
  const rank = (p: PromptTemplate): number => (licenseCovers(game, p.license) ? 0 : 2) + (areaId && p.areas ? 0 : 1);
  return (game.content.prompts || [])
    .filter((p) => !areaId || !p.areas || p.areas.indexOf(areaId) >= 0)
    .map((p, index) => ({ p, index }))
    .sort((a, b) => rank(a.p) - rank(b.p) || a.index - b.index)
    .map((x) => x.p);
}
