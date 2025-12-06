import type { Meta, StoryObj } from '@storybook/react';
import { SearchStats } from './SearchStats';
import { SearchStats as SearchStatsType } from '../../../../types';

const meta: Meta<typeof SearchStats> = {
  title: 'Features/Search/SearchStats',
  component: SearchStats,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SearchStats>;

const sampleStats: SearchStatsType = {
  steps: 10,
  comparisons: 10,
  accesses: 10,
  elapsedTime: 2500,
  found: false,
};

const sampleLog = [
  '線形探索を開始します。目標値: 42',
  'インデックス 0 の値 10 を確認中...',
  'インデックス 1 の値 25 を確認中...',
  'インデックス 2 の値 15 を確認中...',
  'インデックス 3 の値 30 を確認中...',
];

export const InProgress: Story = {
  args: {
    stats: sampleStats,
    log: sampleLog,
    isCompleted: false,
  },
};

export const CompletedFound: Story = {
  args: {
    stats: { ...sampleStats, found: true },
    log: [...sampleLog, '目標値 42 が見つかりました！ (インデックス: 5)'],
    isCompleted: true,
  },
};

export const CompletedNotFound: Story = {
  args: {
    stats: { ...sampleStats, found: false },
    log: [...sampleLog, '目標値 42 は配列内に存在しませんでした。'],
    isCompleted: true,
  },
};

export const EmptyLog: Story = {
  args: {
    stats: {
      steps: 0,
      comparisons: 0,
      accesses: 0,
      elapsedTime: 0,
      found: false,
    },
    log: [],
    isCompleted: false,
  },
};
