// Search Algorithm Types
export type SearchAlgorithm = 'linear' | 'binary';

// Data Pattern Types
export type DataPattern =
  | 'random'
  | 'sorted'
  | 'sorted-sequential'
  | 'sorted-duplicates';

// Element State Types
export type ElementState =
  | 'default'      // 未探索
  | 'searching'    // 探索中
  | 'found'        // 発見
  | 'not-found'    // 未発見
  | 'skipped'      // スキップ（二分探索）
  | 'range'        // 探索範囲（二分探索）
  | 'visited';     // 探索済み

// Search Element
export interface SearchElement {
  value: number;
  state: ElementState;
  index: number;
}

// Search Step
export interface SearchStep {
  elements: SearchElement[];
  currentIndex: number;
  comparisons: number;
  accesses: number;
  description: string;
  found: boolean;
  searchRange?: { left: number; right: number }; // Binary Search用
}

// Search Stats
export interface SearchStats {
  comparisons: number;
  accesses: number;
  elapsedTime: number;
  steps: number;
  found: boolean;
}

// Search Complexity
export interface SearchComplexity {
  worst: string;
  average: string;
  best: string;
}

// Algorithm Definitions
export const SEARCH_ALGORITHMS: Record<SearchAlgorithm, { name: string; complexity: SearchComplexity; description: string }> = {
  linear: {
    name: '線形探索 (Linear Search)',
    complexity: {
      worst: 'O(n)',
      average: 'O(n)',
      best: 'O(1)',
    },
    description: '先頭から順番に目的の値を探索します。データがソートされている必要はありません。',
  },
  binary: {
    name: '二分探索 (Binary Search)',
    complexity: {
      worst: 'O(log n)',
      average: 'O(log n)',
      best: 'O(1)',
    },
    description: 'ソート済み配列を対象に、中央値と比較しながら探索範囲を半分ずつ絞り込みます。',
  },
};

// Data Pattern Definitions
export const DATA_PATTERNS: Record<DataPattern, string> = {
  random: 'ランダム',
  sorted: 'ソート済み',
  'sorted-sequential': 'ソート済み（連続）',
  'sorted-duplicates': 'ソート済み（重複あり）',
};

// Element State Colors
export const ELEMENT_STATE_COLORS: Record<ElementState, string> = {
  default: 'var(--color-chart-3)',
  searching: 'var(--color-searching)',
  found: 'var(--color-found)',
  'not-found': 'var(--color-not-found)',
  skipped: 'var(--color-skipped)',
  range: 'var(--color-range)',
  visited: 'var(--color-visited)',
};

// Search Configuration
export interface SearchConfig {
  algorithm: SearchAlgorithm;
  dataPattern: DataPattern;
  dataSize: number;
  target: number;
  speed: number;
}

// Default Values
export const DEFAULT_DATA_SIZE = 20;
export const MIN_DATA_SIZE = 5;
export const MAX_DATA_SIZE = 200;
export const DEFAULT_SPEED = 500; // milliseconds
export const MIN_SPEED = 100;
export const MAX_SPEED = 2000;
