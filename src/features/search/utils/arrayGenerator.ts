import { DataPattern } from '../../../types';

export interface GenerateArrayResult {
  data: number[];
  target: number;
}

export const generateArray = (size: number, pattern: DataPattern): GenerateArrayResult => {
  switch (pattern) {
    case 'random':
      return generateRandom(size);
    case 'sorted':
      return generateSorted(size);
    case 'sorted-sequential':
      return generateSortedSequential(size);
    case 'sorted-duplicates':
      return generateSortedDuplicates(size);
    default:
      return generateRandom(size);
  }
};

const generateRandom = (size: number): GenerateArrayResult => {
  const data: number[] = [];
  for (let i = 0; i < size; i++) {
    data.push(Math.floor(Math.random() * 100) + 1);
  }
  const target = selectRandomTarget(data);
  return { data, target };
};

const generateSorted = (size: number): GenerateArrayResult => {
  const data: number[] = [];
  const usedNumbers = new Set<number>();

  // 重複なし、連続なしのランダムな数値を生成
  while (data.length < size) {
    const num = Math.floor(Math.random() * (size * 3)) + 1;
    if (!usedNumbers.has(num)) {
      usedNumbers.add(num);
      data.push(num);
    }
  }

  // ソート
  data.sort((a, b) => a - b);
  const target = selectRandomTarget(data);
  return { data, target };
};

const generateSortedSequential = (size: number): GenerateArrayResult => {
  const data: number[] = [];
  for (let i = 0; i < size; i++) {
    data.push(i + 1);
  }
  const target = selectRandomTarget(data);
  return { data, target };
};

const generateSortedDuplicates = (size: number): GenerateArrayResult => {
  const data: number[] = [];
  const uniqueValues = Math.max(3, Math.floor(size / 4));
  for (let i = 0; i < size; i++) {
    data.push(Math.floor(Math.random() * uniqueValues) + 1);
  }
  data.sort((a, b) => a - b);
  const target = selectRandomTarget(data);
  return { data, target };
};

export const selectRandomTarget = (data: number[]): number => {
  if (data.length === 0) return 1;
  const randomIndex = Math.floor(Math.random() * data.length);
  return data[randomIndex];
};

export const sortArrayIfNeeded = (data: number[], algorithm: string): number[] => {
  if (algorithm === 'binary') {
    return [...data].sort((a, b) => a - b);
  }
  return data;
};
