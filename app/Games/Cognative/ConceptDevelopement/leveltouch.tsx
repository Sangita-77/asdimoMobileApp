import TouchGame from "../../UI/TouchMoveGame";

const gameLevels = [
  {
    title: "Find the Red",
    instruction: "Touch the Red Circle",
    correctAnswer: "red",
    elements: [
      {
        id: "red",
        label: "Red",
        color: "#FF3333",
        shape: "circle" as const,
      },
      {
        id: "blue",
        label: "Blue",
        color: "#3388FF",
        shape: "square" as const,
      },
    ],
  },
  {
    title: "Find the Star",
    instruction: "Touch the Star",
    correctAnswer: "star",
    elements: [
      {
        id: "heart",
        label: "❤️",
        color: "#FFB6C1",
      },
      {
        id: "star",
        label: "⭐",
        color: "#FFD43B",
      },
    ],
  },
  {
    title: "Find the Green",
    instruction: "Touch the Green Circle",
    correctAnswer: "green",
    elements: [
      {
        id: "green",
        label: "Green",
        color: "#22CC66",
        shape: "circle" as const,
      },
      {
        id: "yellow",
        label: "Yellow",
        color: "#FFD43B",
        shape: "square" as const,
      },
    ],
  },
];

export default function GameScreen() {
  return (
    <TouchGame
      levels={gameLevels}
      onComplete={() => console.log("Game completed!")}
      onLevelChange={(level) =>
        console.log("Current Level:", level)
      }
    />
  );
}
