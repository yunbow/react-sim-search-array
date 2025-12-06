import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Select>;

const algorithmOptions = [
  { value: 'linear', label: '線形探索' },
  { value: 'binary', label: '二分探索' },
];

export const Default: Story = {
  args: {
    label: 'アルゴリズム',
    options: algorithmOptions,
  },
};

export const WithoutLabel: Story = {
  args: {
    options: algorithmOptions,
  },
};

export const Disabled: Story = {
  args: {
    label: 'アルゴリズム',
    options: algorithmOptions,
    disabled: true,
  },
};
