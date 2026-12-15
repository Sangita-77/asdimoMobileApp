
import { Asset } from "expo-asset";
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  Animated,
} from "react-native";

import ArrangeThePattern, {
  GameData,
} from "./ArrangeThePattern";

import { commonStyles } from "../../../../constants/globalStyle";

// IMAGES
const RingsFull = require("@/assets/images/Arrange/stackrings01.png");
const Box01 = require("@/assets/images/Arrange/ring1.png");
const Box02 = require("@/assets/images/Arrange/ring2.png");
const Box03 = require("@/assets/images/Arrange/ring3.png");
const Box04 = require("@/assets/images/Arrange/ring4.png");
const Box05 = require("@/assets/images/Arrange/ring5.png");
// const Box03Slot = require("@/assets/images/Arrange/box03Slot.png");
// const Box05Slot = require("@/assets/images/Arrange/box05Slot.png");

// LEVEL 5 BOARD BACKGROUND
const Level5SlotBG = require("@/assets/images/Arrange/stackringbg.png");

export default function ArrangeThePattern5() {
  const [ready, setReady] = useState(false);
  const [showLevelOverlay, setShowLevelOverlay] = useState(true);

  const { width, height } = useWindowDimensions();

  // ANIMATION VALUES
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  // DIMENSIONS
  const boardWidth = Math.min(width * 0.94, 1100);
  const boardHeight = height * 0.36;

  const trayWidth = Math.min(width * 0.56, 650);
  const trayHeight = height * 0.36;

  // const slotSize = Math.min(width * 0.14, 90);
  // const pieceSize = Math.min(width * 0.14, 90);
  const slotSize = Math.min(
    Math.max(width * 0.14, height * 0.18),
    height * 0.23
  );
  const pieceSize = Math.min(
    Math.max(width * 0.14, height * 0.18),
    height * 0.23
  );

  // const ringsfullSize = Math.min(width * 0.3, 246);
  const ringsfullSize = Math.min(
    Math.max(width * 0.292, height * 0.45),
    height * 0.65
    // 246
  );

  const customBGHeight = Math.min(
    Math.max(height * 0.71, width * 0.85),
    height * 0.71
  );

  // PRELOAD IMAGES
  useEffect(() => {
    let mounted = true;

    const preload = async () => {
      try {
        await Asset.loadAsync([
          RingsFull,
          Box01,
          Box02,
          Box03,
          Box04,
          Box05,
          Level5SlotBG,
        ]);

        if (mounted) {
          setReady(true);
        }
      } catch (error) {
        console.error("Image preload error:", error);
      }
    };

    preload();

    return () => {
      mounted = false;
    };
  }, []);

  // LEVEL INTRO ANIMATION
  useEffect(() => {
    if (!ready) return;

    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),

      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      setShowLevelOverlay(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [ready, scaleAnim, opacityAnim]);

  // RESPONSIVE BOX POSITIONS
  const boxPositions = {
    box01: { left: boardWidth * 0.533, top: boardHeight * 0.68, }, // Move left // Move up
    box02: { left: boardWidth * 0.533, top: boardHeight * 0.54, },
    box03: { left: boardWidth * 0.533, top: boardHeight * 0.41, },
    box04: { left: boardWidth * 0.533, top: boardHeight * 0.29, },
    box05: { left: boardWidth * 0.533, top: boardHeight * 0.19, },
  };

  // LEVEL 5 GAME DATA
  const level5Data: GameData = {

    slots: [
      { id: 1, x: boardWidth * 0.35, y: (boardHeight - ringsfullSize) / 6, size: ringsfullSize, image: RingsFull, },
      { id: 2, x: boxPositions.box01.left, y: boxPositions.box01.top, size: slotSize, image: Box01, opacity: 0, },
      { id: 3, x: boxPositions.box02.left, y: boxPositions.box02.top, size: slotSize, image: Box02, opacity: 0, },
      { id: 4, x: boxPositions.box03.left, y: boxPositions.box03.top, size: slotSize, image: Box03, opacity: 0, },
      { id: 5, x: boxPositions.box04.left, y: boxPositions.box04.top, size: slotSize, image: Box04, opacity: 0, },
      { id: 6, x: boxPositions.box05.left, y: boxPositions.box05.top, size: slotSize, image: Box05, opacity: 0, },
    ],

    pieces: [
      { id: 2, size: pieceSize, startX: trayWidth * 0.12, startY: (trayHeight - pieceSize) / 2, image: Box01, },
      { id: 3, size: pieceSize, startX: trayWidth * 0.47, startY: (trayHeight - pieceSize) / 2, image: Box02, },
      { id: 4, size: pieceSize, startX: trayWidth * 0.30, startY: (trayHeight - pieceSize) / 2, image: Box03, },
      { id: 5, size: pieceSize, startX: trayWidth * 0.63, startY: (trayHeight - pieceSize) / 2, image: Box04, },
      { id: 6, size: pieceSize, startX: trayWidth * 0.75, startY: (trayHeight - pieceSize) / 2, image: Box05, },
    ],
  };

  if (!ready) return null;

  return (
    <View style={styles.container}>
      <ArrangeThePattern
        game={level5Data}
        currentLevel={5}
        title="Stack The Rings"
        customSlotBackground={Level5SlotBG}
        hideAnswerBackground={true}
        customSlotBackgroundHeight={customBGHeight}
      />

      {/* LEVEL INTRO */}
      {/* 
      {showLevelOverlay && (
        <Animated.View
          style={[
            styles.overlay,
            {
              opacity: opacityAnim,
            },
          ]}
        >
          <Animated.View
            style={[
              styles.levelCircle,
              {
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <Text style={styles.levelText}>
              LEVEL 5
            </Text>
          </Animated.View>
        </Animated.View>
      )}
      */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    ...commonStyles.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.87)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },

  levelCircle: {
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: "#ffffff22",
    borderWidth: 4,
    borderColor: "#95F21F",
    justifyContent: "center",
    alignItems: "center",
  },

  levelText: {
    fontSize: 42,
    color: "#fff",
    fontFamily: "GroBold",
    letterSpacing: 3,
  },
});
