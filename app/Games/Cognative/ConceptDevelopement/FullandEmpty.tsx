
import SharedBackground from "../../../../components/ui/CompoLoginBack";
import TouchGame from "./TouchMoveGame";

import type { GameLevel } from "./TouchGame.type";

export default function FullandEmpty() {
  const levels: GameLevel[] = [
    {
      title: "Identify the Full Box",
      correctAnswer: "full",
      elements: [
        {
          id: "full",
          elementimage: require("@/assets/images/Cognative/FullNEmptyElement1.png"),
          shape: "circle",
        },
        {
          id: "empty",
          elementimage: require("@/assets/images/Cognative/FullNEmptyElement2.png"),
          shape: "square",
        },
      ],
    },
    {
      title: "Find the Star",
      correctAnswer: "star",
      elements: [
        {
          id: "heart",
          elementimage: require("@/assets/images/Cognative/FullNEmptyElement1.png"),
        },
        {
          id: "star",
          elementimage: require("@/assets/images/Cognative/FullNEmptyElement1.png"),
        },
      ],
    },
    {
      title: "Find the Green",
      correctAnswer: "green",
      elements: [
        {
          id: "green",
          elementimage: require("@/assets/images/Cognative/FullNEmptyElement1.png"),
          shape: "circle",
        },
        {
          id: "yellow",
          elementimage: require("@/assets/images/Cognative/FullNEmptyElement1.png"),
          shape: "square",
        },
      ],
    },
  ];

  return (
    <SharedBackground
      Imagebackground={require("@/assets/images/ConceptDevelopementBG.png")}
      dinoImage={require("@/assets/images/Rabbit.png")}
    >
      <TouchGame
        elementBG={require("@/assets/images/WoodenBoard.png")}
        levels={levels}
        onComplete={() => console.log("Game completed!")}
        onLevelChange={(level) =>
          console.log("Current Level:", level)
        }
      />
    </SharedBackground>
  );
}
