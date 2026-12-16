export interface OpinionItem {
  name: string;
  quote: string;
}

export interface OxQuestion {
  statement: string;
  answer: "O" | "X";
}

export interface WordSearchPuzzle {
  type: "wordsearch";
  title: string;
  grid: string[][];
  words: string[];
  hint: string;
}

export interface SudokuPuzzle {
  type: "sudoku";
  title: string;
  size: 4 | 6;
  grid: number[][];
  hint: string;
}

export type ActivityPuzzle = WordSearchPuzzle | SudokuPuzzle;

export interface NewspaperIssue {
  id: string;
  issueNo: string;
  date: string;
  category: string;
  subhead: string;
  headline: string;
  heroImageUrl: string;
  heroCaption: string;
  wordOfDay: {
    word: string;
    definition: string;
    example: string;
  };
  /** Paragraphs support **bold** markdown and ==todayWord== highlight */
  paragraphs: string[];
  sourceNote: string;
  soloMissions: string[];
  qrPanel?: {
    title: string;
    description: string;
    url: string;
    displayUrl: string;
  };
  triviaBox?: {
    title: string;
    text: string;
  };
  opinionActivity: {
    heading: string;
    opinions: OpinionItem[];
  };
  oxQuiz: OxQuestion[];
  puzzle: ActivityPuzzle;
  prevAnswerNote?: string;
}
