export type GamePhase = 'setup' | 'playing' | 'victory';

export type ObjectIconKey =
  | 'scroll'
  | 'galleon'
  | 'anchor'
  | 'chains'
  | 'chest'
  | 'book'
  | 'rice'
  | 'sword'
  | 'torch'
  | 'compass';

export type TeamFlagKey = 'star' | 'anchor' | 'wave' | 'sun' | 'fish' | 'bird';

export interface Team {
  id: string;
  name: string;
  score: number;
  color: string;
  flag?: TeamFlagKey;
}

export interface QuestionItem {
  id: number;
  objectName: string;
  iconKey: ObjectIconKey;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}
