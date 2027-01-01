import type { Meta, StoryObj } from "@storybook/vue3-vite";
import {
  buttonArgTypes,
  buttonStories as stories,
  type ButtonStory,
} from "../../../stories/button.js";
import { storySource } from "../../../stories/source.js";
import Button from "../src/Button.vue";

const meta = {
  title: "Primitives/Button",
  component: Button,
  argTypes: buttonArgTypes,
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

const story = ({ args, label, leading }: ButtonStory): Story => ({
  args,
  parameters: storySource("vue", "Button", { label, leading }),
  render: (args) => ({
    components: { Button },
    setup: () => ({ args, label, leading }),
    template: `<Button v-bind="args"><template v-if="leading" #leading>{{ leading }}</template>{{ label }}</Button>`,
  }),
});

export const Primary: Story = story(stories.primary);
export const Secondary: Story = story(stories.secondary);
export const Quiet: Story = story(stories.quiet);
export const Danger: Story = story(stories.danger);
export const Large: Story = story(stories.large);
export const Disabled: Story = story(stories.disabled);
export const WithLeading: Story = story(stories.withLeading);
export const AsLink: Story = story(stories.asLink);
export const LongText: Story = story(stories.longText);
