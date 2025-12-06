import type { Meta, StoryObj } from '@storybook/react';
import { ArrayVisualization } from './ArrayVisualization';
import { SearchElement } from '../../../../types';

const meta: Meta<typeof ArrayVisualization> = {
  title: 'Features/Search/ArrayVisualization',
  component: ArrayVisualization,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ArrayVisualization>;

const sampleElements: SearchElement[] = [
  { value: 10, index: 0, state: 'default' },
  { value: 25, index: 1, state: 'default' },
  { value: 15, index: 2, state: 'searching' },
  { value: 30, index: 3, state: 'default' },
  { value: 20, index: 4, state: 'default' },
  { value: 35, index: 5, state: 'default' },
  { value: 40, index: 6, state: 'default' },
  { value: 5, index: 7, state: 'visited' },
  { value: 12, index: 8, state: 'visited' },
  { value: 18, index: 9, state: 'default' },
];

export const Default: Story = {
  args: {
    elements: sampleElements,
    currentIndex: 2,
  },
};

export const Found: Story = {
  args: {
    elements: sampleElements.map((el, idx) =>
      idx === 3 ? { ...el, state: 'found' as const } : el
    ),
    currentIndex: 3,
  },
};

export const WithSearchRange: Story = {
  args: {
    elements: sampleElements,
    currentIndex: 5,
    searchRange: { left: 2, right: 7 },
  },
};

export const Empty: Story = {
  args: {
    elements: [],
  },
};
