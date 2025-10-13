import { defaultConfig } from "@tamagui/config/v4";
import { createTamagui, createTokens } from "tamagui";

const customTokens = createTokens({
  color: {
    paper1: "#fdfaf6",
    paper2: "#f9f5ef",
    paper3: "#e6dccf",
    paper4: "#f7e7c3",
    paper5: "#d4a373",
    paper6: "#b97a57",
    paper7: "#8d5b4c",
    paper8: "#cbb1e6",
    paper9: "#ede2f8",
    paper10: "#8d5b2d",
    paper11: "#2a2a2a",
    paper12: "#bbaea1",
  },
  radius: defaultConfig.tokens.radius,
  zIndex: defaultConfig.tokens.zIndex,
  space: defaultConfig.tokens.space,
  size: defaultConfig.tokens.size,
});

// Get a base theme to copy structure from
const baseTheme = defaultConfig.themes.light_blue;

const config = {
  ...defaultConfig,
  tokens: customTokens,
  themes: {
    ...defaultConfig.themes,
    // Create purple theme with same structure as blue
    paper: {
      ...baseTheme,
      background: "#fdfaf6",
      backgroundHover: "#f9f5ef", // paper2 - lighter hover
      backgroundPress: "#e6dccf", // paper3 - pressed/active tone
      backgroundFocus: "#f7e7c3", // paper4 - highlight/focus
      color: "#3b3b3b", // paper10 - main ink text
      colorHover: "#2a2a2a", // paper11 - deeper ink tone
      colorPress: "#2a2a2a",
      colorFocus: "#3b3b3b",
      borderColor: "#d4a373", // paper5 - warm golden accent
      borderColorHover: "#b97a57", // paper6 - slightly deeper gold
      borderColorPress: "#8d5b4c", // paper7 - rich brown tone
      borderColorFocus: "#d4a373",
      shadowColor: "#bbaea1", // paper12 - soft depth shadow
    },
  },
};

export const tamaguiConfig = createTamagui(config);

export default tamaguiConfig;

export type Conf = typeof tamaguiConfig;

declare module "tamagui" {
  interface TamaguiCustomConfig extends Conf {}
}
