
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  ImageSourcePropType,
  useWindowDimensions,
} from "react-native";
import type { GameResultPayload } from "../../../components/GameCompo/GameSession";
import {
  GameSessionControls,
  useGameSession,
} from "../../../components/GameCompo/GameSession";

type Colour = {
  id: string;
  name: string;
  value: string;
};

type Fruit = {
  id: string;
  name: string;
  colourId: string;
  image: ImageSourcePropType;
};

interface Props {
  gameId?: string;
  gameCategoryName?: string;
  gameName?: string;
  onBack?: () => void;
  onComplete?: (result: GameResultPayload) => void;
}

const colours: Colour[] = [
  { id: "red", name: "Red", value: "#ED1828" },
  { id: "green", name: "Green", value: "#80E719" },
  { id: "yellow", name: "Yellow", value: "#FFDC20" },
  { id: "orange", name: "Orange", value: "#FF821C" },
];

const fruits: Fruit[] = [
  {
    id: "grapes",
    name: "Grapes",
    colourId: "green",
    image: require("../../../assets/images/GameElements/grapes.png"),
  },
  {
    id: "orange",
    name: "Orange",
    colourId: "orange",
    image: require("../../../assets/images/GameElements/orange.png"),
  },
  {
    id: "apple",
    name: "Apple",
    colourId: "red",
    image: require("../../../assets/images/GameElements/apple.png"),
  },
  {
    id: "banana",
    name: "Banana",
    colourId: "yellow",
    image: require("../../../assets/images/GameElements/banana.png"),
  },
];

const FillTheColourGame: React.FC<Props> = ({
  gameId = "fill-the-colour",
  gameCategoryName = "Matching",
  gameName = "Fill The Colour",
  onBack,
  onComplete,
}) => {
  const { width } = useWindowDimensions();
  const {
    elapsedSeconds,
    hintsUsed,
    tryUseHint,
    completeGame,
    resetGame,
  } = useGameSession(gameId, {
    gameCategoryName,
    gameName,
  });

  const [selectedColour, setSelectedColour] = useState<string | null>("red");
  const [matchedFruits, setMatchedFruits] = useState<string[]>([]);
  const [wrongFruit, setWrongFruit] = useState<string | null>(null);
  const [hintedFruit, setHintedFruit] = useState<string | null>(null);
  const [message, setMessage] = useState("Select a colour and matching fruit!");

  const isCompleted = matchedFruits.length === fruits.length;

  // Select fruit
    const handleFruitPress = (fruit: Fruit) => {
    if (!selectedColour || matchedFruits.includes(fruit.id) || isCompleted) {
        return;
    }

    if (fruit.colourId === selectedColour) {
        const updatedMatches = [...matchedFruits, fruit.id];

        setMatchedFruits(updatedMatches);
        setWrongFruit(null);

        if (updatedMatches.length === fruits.length) {
        setSelectedColour(null);
        setMessage("🎉 Amazing! You completed the game!");
        const result = completeGame();
        if (result) {
          console.log("Game completion payload:", result);
          onComplete?.(result);
        }
        } else {
        // Automatically select next colour
        const nextColour = colours.find(
            colour =>
            !updatedMatches.some(
                fruitId =>
                fruits.find(fruit => fruit.id === fruitId)?.colourId === colour.id
            )
        );

        setSelectedColour(nextColour?.id ?? null);
        setMessage("✅ Correct! Find the matching fruit.");
        }
    } else {
        setWrongFruit(fruit.id);
        setMessage("❌ Wrong match! Try again.");
    }
    };

  // Restart game
    const restartGame = () => {
    setSelectedColour("red");
    setMatchedFruits([]);
    setWrongFruit(null);
      setHintedFruit(null);
    setMessage("Find the matching fruit!");
      resetGame();
    };

    const handleHint = () => {
      const nextFruit = fruits.find((fruit) => !matchedFruits.includes(fruit.id));
      if (!nextFruit || !tryUseHint()) return;

      setSelectedColour(nextFruit.colourId);
      setHintedFruit(nextFruit.id);
    };

  const cardWidth = Math.min((width - 60) / 4, 230);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.headerButton}>
          <Text style={styles.headerIcon}>←</Text>
        </Pressable>

        <Text style={styles.heading}>Fill The Colour</Text>

        <Pressable style={styles.headerButton}>
          <Text style={styles.headerIcon}>🔊</Text>
        </Pressable>
      </View>

      <GameSessionControls
        elapsedSeconds={elapsedSeconds}
        hintsUsed={hintsUsed}
        isCompleted={isCompleted}
        onHint={handleHint}
        style={styles.sessionControls}
      />

      {/* Colour Cards */}
      <View style={styles.cardRow}>
        {colours.map(colour => {
          const isSelected = selectedColour === colour.id;

          const isMatched = fruits.some(
            fruit =>
              fruit.colourId === colour.id &&
              matchedFruits.includes(fruit.id)
          );

          return (
            <View
            key={colour.id}
            style={[
                styles.card,
                { width: cardWidth },
                selectedColour === colour.id && styles.selectedCard,
                isMatched && styles.matchedCard,
            ]}
            >
            <View
                style={[
                styles.colourCircle,
                { backgroundColor: colour.value },
                ]}
            />
            </View>
          );
        })}
      </View>

      {/* Fruit Cards */}
      <View style={styles.cardRow}>
        {fruits.map(fruit => {
          const isMatched = matchedFruits.includes(fruit.id);
          const isWrong = wrongFruit === fruit.id;

          return (
            <Pressable
              key={fruit.id}
              disabled={isMatched || isCompleted}
              onPress={() => handleFruitPress(fruit)}
              style={[
                styles.card,
                { width: cardWidth },
                isMatched && styles.matchedCard,
                isWrong && styles.wrongCard,
                hintedFruit === fruit.id && styles.hintedCard,
              ]}
            >
              <Image
                source={fruit.image}
                style={[
                  styles.fruitImage,
                  isMatched && styles.matchedImage,
                ]}
                resizeMode="contain"
              />

              {isMatched && (
                <Text style={styles.checkMark}>✓</Text>
              )}
            </Pressable>
          );
        })}
      </View>

      {/* Result Message */}
      <Text style={styles.message}>{message}</Text>

      <Text style={styles.score}>
        Matched: {matchedFruits.length} / {fruits.length}
      </Text>

      {/* Play Again */}
      {isCompleted && (
        <Pressable style={styles.restartButton} onPress={restartGame}>
          <Text style={styles.restartText}>Play Again</Text>
        </Pressable>
      )}
    </View>
  );
};

export default FillTheColourGame;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#20DDE5",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 50,
  },
  sessionControls: {
    top: 90,
    left: 20,
  },
  headerButton: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: "#FFB900",
    borderWidth: 5,
    borderColor: "#8A470D",
    justifyContent: "center",
    alignItems: "center",
  },
  headerIcon: {
    fontSize: 30,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#65400C",
    backgroundColor: "#FFBD00",
    paddingHorizontal: 60,
    paddingVertical: 15,
    borderRadius: 15,
  },
  cardRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginBottom: 25,
  },
  card: {
    aspectRatio: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 6,
    borderColor: "#C58A4C",
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    position: "relative",
  },
  selectedCard: {
    borderColor: "#FF9800",
    borderWidth: 8,
    transform: [{ scale: 1.05 }],
  },
  matchedCard: {
    borderColor: "#22B75A",
    opacity: 0.75,
  },
  wrongCard: {
    borderColor: "#F44336",
  },
  hintedCard: {
    borderColor: "#FF9800",
    borderWidth: 8,
  },
  colourCircle: {
    width: "65%",
    height: "65%",
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#777",
  },
  fruitImage: {
    width: "85%",
    height: "85%",
  },
  matchedImage: {
    opacity: 0.5,
  },
  checkMark: {
    position: "absolute",
    top: 5,
    right: 8,
    fontSize: 28,
    color: "#22B75A",
    fontWeight: "bold",
  },
  message: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#65400C",
    marginTop: 10,
    textAlign: "center",
  },
  score: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    color: "#65400C",
  },
  restartButton: {
    backgroundColor: "#FFB900",
    paddingHorizontal: 35,
    paddingVertical: 15,
    borderRadius: 15,
    marginTop: 20,
  },
  restartText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});
