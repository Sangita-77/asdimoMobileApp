
import SharedBackground from "@/components/ui/CompoLoginBack";
import TouchGame from "../../UI/TouchMoveGame";

import type { GameLevel } from "../../UI/TouchGame.type";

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
      title: "Identify the Empty Box",
      correctAnswer: "emptycup",
      elements: [
        {
          id: "fullcup",
          elementimage: require("@/assets/images/Cognative/fullcup.png"),
        },
        {
          id: "emptycup",
          elementimage: require("@/assets/images/Cognative/emptycup.png"),
        },
      ],
    },
    {
      title: "Identify the Heavy Object",
      correctAnswer: "heavychair",
      elements: [
        {
          id: "heavychair",
          elementimage: require("@/assets/images/Cognative/heavychair.png"),
          shape: "circle",
        },
        {
          id: "lightball",
          elementimage: require("@/assets/images/Cognative/lightball.png"),
          shape: "square",
        },
      ],
    },
    {
      title: "Identify the Light Object",
      correctAnswer: "lightfeather",
      elements: [
        {
          id: "lightfeather",
          elementimage: require("@/assets/images/Cognative/lightfeather.png"),
          shape: "circle",
        },
        {
          id: "heavywood",
          elementimage: require("@/assets/images/Cognative/heavywood.png"),
          shape: "square",
        },
      ],
    },
    {
      title: "Identify the Cold Object",
      correctAnswer: "coldicecream",
      elements: [
        {
          id: "hotcup",
          elementimage: require("@/assets/images/Cognative/hotcup.png"),
          shape: "circle",
        },
        {
          id: "coldicecream",
          elementimage: require("@/assets/images/Cognative/coldicecream.png"),
          shape: "square",
        },
      ],
    },
    {
      title: "Identify the Hot Object",
      correctAnswer: "hotfire",
      elements: [
        {
          id: "hotfire",
          elementimage: require("@/assets/images/Cognative/hotfire.png"),
          shape: "circle",
        },
        {
          id: "coldicecube",
          elementimage: require("@/assets/images/Cognative/coldicecube.png"),
          shape: "square",
        },
      ],
    },
    {
      title: "Identify the Big Animal",
      correctAnswer: "bigelephant",
      elements: [
        {
          id: "bigelephant",
          elementimage: require("@/assets/images/Cognative/bigelephant.png"),
          shape: "circle",
        },
        {
          id: "samllrate",
          elementimage: require("@/assets/images/Cognative/samllrate.png"),
          shape: "square",
        },
      ],
    },
    {
      title: "Identify the Tall Animal",
      correctAnswer: "tallgiraffe",
      elements: [
        {
          id: "tallgiraffe",
          elementimage: require("@/assets/images/Cognative/tallgiraffe.png"),
          shape: "circle",
        },
        {
          id: "smallcat",
          elementimage: require("@/assets/images/Cognative/smallcat.png"),
          shape: "square",
        },
      ],
    },
    {
      title: "Identify the Tall Plant",
      correctAnswer: "tallplant",
      elements: [
        {
          id: "tallplant",
          elementimage: require("@/assets/images/Cognative/tallplant.png"),
          shape: "circle",
        },
        {
          id: "smallplant",
          elementimage: require("@/assets/images/Cognative/smallplant.png"),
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
