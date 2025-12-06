import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from './Slider';
import { useState } from 'react';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  args: {
    label: 'アニメーション速度',
    min: 100,
    max: 2000,
    step: 100,
    value: 500,
  },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <Slider
        {...args}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
      />
    );
  },
};

export const WithoutLabel: Story = {
  args: {
    min: 0,
    max: 100,
    value: 50,
  },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <Slider
        {...args}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
      />
    );
  },
};

export const Disabled: Story = {
  args: {
    label: 'アニメーション速度',
    min: 100,
    max: 2000,
    value: 500,
    disabled: true,
  },
};
