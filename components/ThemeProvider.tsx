import React, { createContext, ReactNode, useContext } from "react";

interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    error: string;
  };
  fonts: {
    regular: string;
    bold: string;
  };
  spacing: (value: number) => number;
}

const theme: Theme = {
  colors: {
    primary: "#4a90e2",
    secondary: "#f5f5f5",
    background: "#fff",
    text: "#333",
    error: "red",
  },
  fonts: {
    regular: "System",
    bold: "System",
  },
  spacing: (value: number) => value * 8,
};

const ThemeContext = createContext<Theme>(theme);

export const ThemeProvider = ({ children }: { children: ReactNode }) => (
  <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
);

export const useTheme = () => useContext(ThemeContext);
