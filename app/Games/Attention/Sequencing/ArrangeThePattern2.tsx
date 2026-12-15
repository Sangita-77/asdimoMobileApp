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

const Ball01 = require("@/assets/images/Arrange/ball01.png");
const Ball02 = require("@/assets/images/Arrange/ball02.png");
const Ball02Slot = require("@/assets/images/Arrange/ball02Slot.png");
const Ball03 = require("@/assets/images/Arrange/ball03.png");
const Ball04 = require("@/assets/images/Arrange/ball04.png");
const Ball04Slot = require("@/assets/images/Arrange/ball04Slot.png");
const Ball05 = require("@/assets/images/Arrange/ball05.png");


export default function ArrangeThePattern2() {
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

  const slotSize = Math.min(width * 0.14, 99);
  const pieceSize = Math.min(width * 0.14, 99);

  useEffect(() => {
    let mounted = true;

    const preload = async () => {
      try {
        await Asset.loadAsync([
          Ball01,
          Ball02,
          Ball02Slot,
          Ball03,
          Ball04,
          Ball04Slot,
          Ball05,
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


  const level2Data: GameData = {
    slots: [
      { id: 1, x: boardWidth * 0.165, y: (boardHeight - slotSize) / 2, size: slotSize, image: Ball01, }, 
      { id: 2, x: boardWidth * 0.30, y: (boardHeight - slotSize) / 2, size: slotSize, image: Ball02Slot, },
      { id: 3, x: boardWidth * 0.445, y: (boardHeight - slotSize) / 2, size: slotSize, image: Ball03, },
      { id: 4, x: boardWidth * 0.585, y: (boardHeight - slotSize) / 2, size: slotSize, image: Ball04Slot, },
      { id: 5, x: boardWidth * 0.715, y: (boardHeight - slotSize) / 2, size: slotSize, image: Ball05, },
    ],

    pieces: [
      { id: 2, size: pieceSize, startX: trayWidth * 0.32, startY: (trayHeight - pieceSize) / 2, image: Ball02, },
      { id: 4, size: pieceSize, startX: trayWidth * 0.50, startY: (trayHeight - pieceSize) / 2, image: Ball04, },
    ],
  };

  if (!ready) return null;

  return (
    <View style={styles.container}>

      <ArrangeThePattern
        game={level2Data}
        currentLevel={2}
        title={"Sequence The Balls \nLarge To Small"}
      />

      {/* LEVEL INTRO */}

      {/* {showLevelOverlay && (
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
              LEVEL 1
            </Text>
          </Animated.View>
        </Animated.View>
      )} */}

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
