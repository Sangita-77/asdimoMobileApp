import { ImageSourcePropType } from "react-native";
export type GameElement = {
  id: string;
  // label: string;
  // emoji?: string;
  elementimage?: ImageSourcePropType;
  // color: string;
  shape?: "circle" | "square";
};

export type GameLevel = {
  title: string;
  // instruction: string;
  elements: GameElement[];
  correctAnswer: string;
};

export type TouchGameProps = {
  levels: GameLevel[];
  onComplete?: () => void;
  onLevelChange?: (level: number) => void;
  elementBG?: ImageSourcePropType;
};