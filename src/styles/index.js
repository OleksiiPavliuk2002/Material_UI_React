export const Colors = {
  primary: "#00adb5",
  secondary: "#00c7c0",
  success: "#4caf50",
  info: "#00d5ff",
  danger: "#FF5722",
  warning: "#FFC107",
  dark: "#22414d",
  light: "#aaa",
  muted: "#abafb3",
  border: "#DDDFE1",
  inverse: "#2F3D4A",
  shaft: "#333",
  dove_gray: "#d5d5d5",
  body_bg: "#f3f6f9",
  white: "#fff",
  black: "#000",
};

const overrides = {
  palette: {
    mode: "light",
    primary: {
      main: Colors.primary,
      contrastText: Colors.white,
    },
    secondary: {
      main: Colors.secondary,
    },
    text: {
      primary: Colors.shaft,
      secondary: Colors.light,
    },
    background: {
      default: Colors.body_bg,
      paper: Colors.white,
    },
  },
  typography: {
    fontFamily: 'Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 600 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 2 },
        containedPrimary: {
          paddingTop: 12,
          paddingBottom: 12,
          paddingLeft: 28,
          paddingRight: 28,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { backgroundColor: Colors.white, color: Colors.shaft, boxShadow: '0 2px 2px rgba(0,0,0,0.06)' },
      },
    },
    MuiImageListItemBar: {
      styleOverrides: {
        root: { background: 'linear-gradient(0deg, rgba(0,0,0,0.55), rgba(0,0,0,0.1))' },
        titleWrap: { padding: '8px 12px' },
      },
    },
  },
};

import { createTheme } from "@mui/material/styles";
const theme = createTheme(overrides);

export { overrides };
export default theme;
