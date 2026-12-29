import * as React from 'react';

import { ContentBundle, Localized } from '../core/content/types';
import { Lang } from '../core/i18n/locale';
import { FeedbackSender } from '../core/feedback/feedback';
import { PinboardSource, PinUseCase } from '../core/pinboard/pinboard';
import { RegattaSync } from '../core/regatta/regatta';
import { Outcome, PlayerState } from '../core/progress/state';
import { Strings } from './i18n/strings';
import { Theme } from './theme/types';

export type View =
  | { name: 'map' }
  | { name: 'passport'; stamp?: string }
  | { name: 'cheatsheet' }
  | { name: 'admin' }
  | { name: 'review' }
  | { name: 'exam'; islandId: string }
  | { name: 'workshop'; task?: string }
  | { name: 'pinboard'; draft?: PinDraft }
  | { name: 'island'; islandId: string }
  | { name: 'module'; moduleId: string };

/** What the form of the harbour board starts with, e.g. one of the player's own use cases. */
export interface PinDraft {
  title: string;
  prompt: string;
  useCase?: PinUseCase;
}

export interface Game {
  content: ContentBundle;
  player: PlayerState;
  lang: Lang;
  strings: Strings;
  theme: Theme;
  showDrafts: boolean;
  /** Days until a missed quiz question comes back, first and second time. */
  reviewIntervals: number[];
  /** Where reports go, e.g. «Stimmt das noch?»; missing without the feedback list. */
  feedback?: FeedbackSender;
  /** Opens the feedback form for the current screen, e.g. from the done screen of a stage. */
  openFeedback?: () => void;
  /** Shared prompts; missing while the board's lists are not set up. */
  pinboard?: PinboardSource;
  /** The comparison between areas and crews; missing while its list is not set up. */
  regatta?: RegattaSync;
  /** True for the editorial team (those who see the evaluation); they see drafts marked as such. */
  editor?: boolean;
  /** Display name of the signed-in person, from SharePoint; missing in the demo. */
  userName?: string;
  /** Address under which colleagues and calendar entries reach the app; missing where there is none, e.g. in an LMS. */
  appUrl?: string;
  /** Text of the current language. */
  t: (text: Localized) => string;
  /** Applies a state change, saves it and celebrates earned XP. */
  apply: <T extends Outcome>(change: (state: PlayerState) => T) => T;
  /** Changes the state without XP, e.g. profile settings. */
  update: (change: (state: PlayerState) => PlayerState) => PlayerState;
  navigate: (view: View) => void;
}

export const GameContext = React.createContext<Game | undefined>(undefined);

export function useGame(): Game {
  const game = React.useContext(GameContext);
  if (!game) throw new Error('useGame must be used inside <GameContext.Provider>');
  return game;
}
