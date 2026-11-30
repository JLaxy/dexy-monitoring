import { createTheme, rem } from "@mantine/core";

export const theme = createTheme({
  primaryColor: "dexy_green",
  primaryShade: 7,
  colors: {
    dexy_green: [
      "#edfbf1",
      "#d3f5db",
      "#a9eabb",
      "#7bda95",
      "#51be64",
      "#3fa855",
      "#2f8a43",
      "#266f37",
      "#20582e",
      "#1b4827",
    ],
  },
  fontSizes: {
    "2xs": rem(10),
    "3xs": rem(8),

    "2xl": rem(24),
    "3xl": rem(30),
    "4xl": rem(36),
    "5xl": rem(48),
  },
});
