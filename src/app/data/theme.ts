import { themeOption, TypeDataTheme } from "../libs/Index";

export const DataTheme: TypeDataTheme[] = [
  {
    name: "sky",
    deg: -45,
    className: "absolute top-[7%] left-[7%] -translate-x-1/2 -translate-y-1/2",
    tilt: "-rotate-45",
  },
  {
    name: "night",
    deg: 0,
    className: "absolute -top-8 left-1/2 -translate-x-1/2",
    tilt: "",
  },
  {
    name: "spring",
    deg: 45,
    className: "absolute top-[7%] right-[7%] translate-x-1/2 -translate-y-1/2",
    tilt: "rotate-45",
  },
];

export const themeColorMesh = {
  springGlobe: "#748420",
  springEye: "#d3e789",
  springCornea: "#748420",

  nightGlobe: "#9D84FF",
  nightEye: "#161616",
  nightCornea: "#9D84FF",

  skyGlobe: "#D0ECF5",
  skyEye: "#D0ECF5",
  skyCornea: "#69C2EE", // ex-lightCornea
};

// Warna blackhole per tema.
// hot  = tepi dalam cincin (paling terang)   mid = badan cincin
// cool = tepi luar cincin    glow = kabut di sekitar    dark = mulut lubang
// additive: true untuk latar gelap (cahaya menyala), false untuk latar terang.
export const blackHoleColors = {
  night: {
    hot: "#f1ecff",
    mid: "#9D84FF",
    cool: "#4b4bdf",
    glow: "#4b4bdf",
    dark: "#07060f",
    additive: true,
  },
  sky: {
    hot: "#ffffff",
    mid: "#D0ECF5",
    cool: "#9fd8f2",
    glow: "#ffffff",
    dark: "#0d3b66",
    additive: false,
  },
  spring: {
    hot: "#fffde0",
    mid: "#f4f9a8",
    cool: "#9aae2e",
    glow: "#f4ffc3",
    dark: "#3a450f",
    additive: false,
  },
};

export const themeOptionsButton: { id: themeOption; color: string }[] = [
  { id: "sky", color: "#69C2EE" },
  { id: "night", color: "#161616" },
  { id: "spring", color: "#d3e789" },
];
