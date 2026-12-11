import React, { ReactNode, RefObject } from "react";

export interface CardLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export interface ScrambleTextProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  speed?: number;
  duration?: number;
  chars?: string;
  revealDelay?: number;
}

export interface NavCircleActionProps
  extends React.HTMLAttributes<HTMLDivElement> {
  container: RefObject<null>;
}

export type OpenState = {
  name: string;
  open: boolean;
};

export type OpenContextType = {
  isOpen: OpenState;
  setIsOpen: React.Dispatch<React.SetStateAction<OpenState>>;
};

export type DescriptionItem = {
  name: string;
  value: string;
};

export type Website = {
  name: string;
  link: string;
};

export interface ProjectInfo {
  description: DescriptionItem[];
  website: Website;
  video: string;
  project_web: string;
}

export type themeOption = "night" | "sky" | "spring";
export type haveMoodOption = "true" | "false";

export interface TypeDataTheme {
  name: themeOption;
  deg: number;
  className: string; // posisi label di sekitar jam
  tilt: string; // kemiringan label supaya sejajar lengkung jam
}

export interface HocInterface {
  children: ReactNode;
}
