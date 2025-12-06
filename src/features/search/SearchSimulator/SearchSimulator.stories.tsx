import type { Meta, StoryObj } from '@storybook/react';
import { SearchSimulator } from './SearchSimulator';

const meta: Meta<typeof SearchSimulator> = {
  title: 'Features/SearchSimulator',
  component: SearchSimulator,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof SearchSimulator>;

export const LinearSearch: Story = {
  args: {
    initialAlgorithm: 'linear',
    initialPattern: 'random',
    initialSize: 20,
  },
};

export const BinarySearch: Story = {
  args: {
    initialAlgorithm: 'binary',
    initialPattern: 'sorted',
    initialSize: 20,
  },
};

export const LargeDataset: Story = {
  args: {
    initialAlgorithm: 'linear',
    initialPattern: 'random',
    initialSize: 50,
  },
};
