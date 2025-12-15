import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { Button023 } from './Button023';

const meta = {
  component: Button023,
} satisfies Meta<typeof Button023>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};