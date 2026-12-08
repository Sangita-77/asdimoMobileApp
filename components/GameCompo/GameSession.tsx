import { useCallback, useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { saveGameResult } from "@/services/authService";

export const MAX_GAME_HINTS = 2;

export type GameResultPayload = {
  gameId: string;
  gameCategoryName: string;
  gameName: string;
  elapsedSeconds: number;
  finishTime: number;
  hintsUsed: number;
  hintUsed: number;
};

export type UseGameSessionOptions = {
  gameCategoryName?: string;
  gameName?: string;
  autoSave?: boolean;
};

function formatTitleCase(value: string) {
  return value
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function resolveGameMetadata(
  gameId: string,
  options?: UseGameSessionOptions,
) {
  const normalizedId = gameId.trim();
  const levelMatch = normalizedId.match(/^(.*?)[-_](\d+)$/);
  const baseSlug = levelMatch ? levelMatch[1] : normalizedId;
  const levelNumber = levelMatch ? levelMatch[2] : null;

  const fallbackCategory =
    formatTitleCase(baseSlug) || "General";
  const fallbackName = levelNumber
    ? `${fallbackCategory} Level ${levelNumber}`
    : fallbackCategory;

  const gameCategoryName =
    options?.gameCategoryName?.trim() || fallbackCategory;
  const gameName = options?.gameName?.trim() || fallbackName;

  return { gameCategoryName, gameName };
}

export function useGameSession(
  gameId: string,
  options?: UseGameSessionOptions,
) {
  const startedAt = useRef<number | null>(null);
  const hintsUsedRef = useRef(0);
  const completedRef = useRef(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [isSavingResult, setIsSavingResult] = useState(false);

  const autoSave = options?.autoSave ?? true;
  const { gameCategoryName, gameName } = resolveGameMetadata(gameId, options);

  useEffect(() => {
    startedAt.current = Date.now();

    const updateElapsedTime = () => {
      if (!completedRef.current && startedAt.current !== null) {
        setElapsedSeconds(
          Math.floor((Date.now() - startedAt.current) / 1000),
        );
      }
    };

    const interval = setInterval(updateElapsedTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const tryUseHint = useCallback(() => {
    if (
      completedRef.current ||
      hintsUsedRef.current >= MAX_GAME_HINTS
    ) {
      return false;
    }

    const nextHintsUsed = hintsUsedRef.current + 1;
    hintsUsedRef.current = nextHintsUsed;
    setHintsUsed(nextHintsUsed);
    return true;
  }, []);

  const completeGame = useCallback((): GameResultPayload | null => {
    if (completedRef.current) {
      return null;
    }

    completedRef.current = true;
    const startTime = startedAt.current ?? Date.now();
    const finishSeconds = Math.max(
      0,
      Math.floor((Date.now() - startTime) / 1000),
    );
    const totalHintsUsed = hintsUsedRef.current;

    setElapsedSeconds(finishSeconds);

    const result: GameResultPayload = {
      gameId,
      gameCategoryName,
      gameName,
      elapsedSeconds: finishSeconds,
      finishTime: finishSeconds,
      hintsUsed: totalHintsUsed,
      hintUsed: totalHintsUsed,
    };

    if (autoSave) {
      setIsSavingResult(true);
      void saveGameResult({
        gameCategoryName,
        gameName,
        finishTime: finishSeconds,
        hintUsed: totalHintsUsed,
      })
        .then((response) => {
          console.log("Game result saved:", response);
        })
        .catch((error) => {
          console.error("Failed to save game result:", error);
        })
        .finally(() => {
          setIsSavingResult(false);
        });
    }

    return result;
  }, [autoSave, gameCategoryName, gameId, gameName]);

  const resetGame = useCallback(() => {
    startedAt.current = Date.now();
    hintsUsedRef.current = 0;
    completedRef.current = false;
    setElapsedSeconds(0);
    setHintsUsed(0);
    setIsSavingResult(false);
  }, []);

  return {
    elapsedSeconds,
    hintsUsed,
    isSavingResult,
    tryUseHint,
    completeGame,
    resetGame,
  };
}

export function GameSessionControls({
  elapsedSeconds,
  hintsUsed,
  isCompleted = false,
  onHint,
  style,
}: {
  elapsedSeconds: number;
  hintsUsed: number;
  isCompleted?: boolean;
  onHint: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const minutes = Math.floor(elapsedSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (elapsedSeconds % 60).toString().padStart(2, "0");
  const hintsUnavailable = isCompleted || hintsUsed >= MAX_GAME_HINTS;

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.timer}>Time {minutes}:{seconds}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: hintsUnavailable }}
        disabled={hintsUnavailable}
        onPress={onHint}
        style={[styles.hintButton, hintsUnavailable && styles.disabledHint]}
      >
        <Text style={styles.hintText}>💡 Hint {hintsUsed}/{MAX_GAME_HINTS}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 8,
    left: 100,
    zIndex: 1000,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  timer: {
    backgroundColor: "#000000bb",
    borderRadius: 8,
    color: "#fff",
    fontWeight: "700",
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  hintButton: {
    backgroundColor: "#ffd900",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  disabledHint: {
    opacity: 0.55,
  },
  hintText: {
    color: "#222",
    fontWeight: "700",
  },
});
