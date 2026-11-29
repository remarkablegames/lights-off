export interface Cell {
  on: boolean;
}

export type Grid = Cell[][];

export type GameStatus = 'playing' | 'won';
