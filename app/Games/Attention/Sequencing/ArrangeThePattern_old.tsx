import BackButton from "@/components/ButtonCompo/BackButton";
import SettingsButton from "@/components/ButtonCompo/SettingsButton";
import LandscapeLock from "@/components/ui/ScreenOrientation";
import { AudioPlayer, createAudioPlayer } from "expo-audio";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import ConfettiCannon from "react-native-confetti-cannon";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import ChalkCircle from "../../../../components/AnimationCompo/Hinthand";
import {
  GameSessionControls,
  useGameSession,
} from "../../../../components/GameCompo/GameSession";
import { commonStyles } from "../../../../constants/globalStyle";
import { Theme } from "../../../../constants/theme";
import DraggablePiece from "./DraggablePiece";

const bgImg = require("@/assets/images/sequencingbg.png");
const SlotBG = require("@/assets/images/sequencingboard1.png");
const AnsSlotBG = require("@/assets/images/sequencingboard2.png");
const TitleBoard = require("@/assets/images/TitleBoard.png");
const settingsImg = require("@/assets/images/settingButton.png");
const BackButtonIcon = require("@/assets/images/BackButton.png");

export type Slot = {
  id: number;
  x: number;
  y: number;
  size: number;
  image: any;
};

export type Piece = {
  id: number;
  size: number;
  image: any;
  startX: number;
  startY: number;
};

export type GameData = {
  slots: Slot[];
  pieces: Piece[];
};

type Layout = {
  x: number;
  y: number;
  width: number;
  height: number;
};


export default function ArrangeThePattern({
  game,
  currentLevel,
}: {
  game: GameData;
  currentLevel: number;
}) {
  const { width, height } = useWindowDimensions();
  const router = useRouter();
  const slots = game?.slots ?? [];
  const piecesData = game?.pieces ?? [];

  const {
    elapsedSeconds,
    hintsUsed,
    tryUseHint,
    completeGame,
  } = useGameSession(
    `arrangethepattern-${currentLevel}`,
    {
      gameCategoryName: "Attention",
      gameName: `Arrange The Pattern Level ${currentLevel}`,
    }
  );


  // RESPONSIVE DIMENSIONS
  const boardWidth = Math.min(width * 0.94, 1100);
  const boardHeight = height * 0.36;
  const trayWidth = Math.min(width * 0.56, 850);
  const trayHeight = height * 0.36;


  const [placed, setPlaced] = useState<number[]>([]);
  const [showHint, setShowHint] = useState<number | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [hintPath, setHintPath] = useState<{
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
  } | null>(null);

  const [slotBoxLayout, setSlotBoxLayout] = useState<Layout>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  const [pieceBoxLayout, setPieceBoxLayout] = useState<Layout>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  
  // AUDIO
  const correctSoundRef = useRef<AudioPlayer | null>(null);
  const wrongSoundRef = useRef<AudioPlayer | null>(null);
  const winSoundRef = useRef<AudioPlayer | null>(null);

  useEffect(() => {
    const correctPlayer = createAudioPlayer(
      require("../../../../assets/musics/Correct.mp3")
    );

    const wrongPlayer = createAudioPlayer(
      require("../../../../assets/musics/Wrong.mp3")
    );

    const winPlayer = createAudioPlayer(
      require("../../../../assets/musics/Win.mp3")
    );

    correctSoundRef.current = correctPlayer;
    wrongSoundRef.current = wrongPlayer;
    winSoundRef.current = winPlayer;

    return () => {
      correctPlayer.remove();
      wrongPlayer.remove();
      winPlayer.remove();

      correctSoundRef.current = null;
      wrongSoundRef.current = null;
      winSoundRef.current = null;
    };
  }, []);

  const playCorrect = () => {
    const player = correctSoundRef.current;
    if (!player) return;
    player.seekTo(0);
    player.play();
  };

  const playWrong = () => {
    const player = wrongSoundRef.current;
    if (!player) return;
    player.seekTo(0);
    player.play();
  };

  const playWin = () => {
    const player = winSoundRef.current;
    if (!player) return;
    player.seekTo(0);
    player.play();
  };


  const handleHint = () => {
    const remaining = piecesData.find(
      (piece) => !placed.includes(piece.id)
    );

    if (!remaining) return;
    const target = slots.find(
      (slot) => slot.id === remaining.id
    );
    if (!target) return;

    if (
      !slotBoxLayout.width ||
      !pieceBoxLayout.width
    ) {
      return;
    }

    if (!tryUseHint()) return;
    setShowHint(remaining.id);

    const fromX =
      pieceBoxLayout.x +
      remaining.startX +
      remaining.size / 2;

    const fromY =
      pieceBoxLayout.y +
      remaining.startY +
      remaining.size / 2;

    const toX =
      slotBoxLayout.x +
      target.x +
      target.size / 2;

    const toY =
      slotBoxLayout.y +
      target.y +
      target.size / 2;

    setHintPath({
      fromX,
      fromY,
      toX,
      toY,
    });

    const timer = setTimeout(() => {
      setShowHint(null);
      setHintPath(null);
    }, 4000);

    // Timer is cleared when the hint is replaced or
    // the component unmounts through the effect below.
    hintTimerRef.current = timer;
  };

  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  useEffect(() => {
    return () => {
      if (hintTimerRef.current) {
        clearTimeout(hintTimerRef.current);
      }
    };
  }, []);


  const routes = [
    "/Games/Attention/Sequencing/ArrangeThePattern1",
  ] as const;

  const isCompletedRef = useRef(false);

  useEffect(() => {
    if (
      piecesData.length === 0 ||
      placed.length !== piecesData.length ||
      isCompletedRef.current
    ) {
      return;
    }

    const result = completeGame();
    if (!result) return;
    isCompletedRef.current = true;
    playWin();
    setShowCelebration(true);
    const timer = setTimeout(() => {
      setShowCelebration(false);

      if (currentLevel < routes.length) {
        router.replace(routes[currentLevel]);
      } else {
        router.replace(
          "/Games/Attention/Sequencing/GameComplete"
        );
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [
    placed,
    piecesData.length,
    completeGame,
    currentLevel,
    router,
  ]);

  function HintHand({
    path,
  }: {
    path: {
      fromX: number;
      fromY: number;
      toX: number;
      toY: number;
    };
  }) {
    const translateX = useSharedValue(path.fromX);
    const translateY = useSharedValue(path.fromY);

    useEffect(() => {
      let active = true;

      let timer: ReturnType<typeof setTimeout>;

      const loop = () => {
        if (!active) return;

        translateX.value = withSpring(path.toX);
        translateY.value = withSpring(path.toY);

        timer = setTimeout(() => {
          if (!active) return;

          translateX.value = withSpring(path.fromX);
          translateY.value = withSpring(path.fromY);

          timer = setTimeout(loop, 1000);
        }, 1500);
      };

      translateX.value = path.fromX;
      translateY.value = path.fromY;

      loop();

      return () => {
        active = false;
        clearTimeout(timer);
      };
    }, [path]);

    const animatedStyle = useAnimatedStyle(() => ({
      position: "absolute",
      top: 0,
      left: 0,
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    }));

    return (
      <Animated.Text
        style={[
          animatedStyle,
          {
            fontSize: 40,
            zIndex: 999,
            elevation: 999,
          },
        ]}
      >
        👆
      </Animated.Text>
    );
  }

  if (!game || !game.slots || !game.pieces) {
    return null;
  }

  return (
    <>
      <LandscapeLock />

      <SafeAreaView
        style={styles.safeArea}
        edges={["left", "right"]}
      >
        <BackButton icon={BackButtonIcon} />
        <ImageBackground
          source={bgImg}
          style={commonStyles.absoluteFill}
          resizeMode="cover"
        >
          <GestureHandlerRootView style={{ flex: 1 }}>

            <View style={styles.container}>

              {/* GAME CONTROLS */}
              <View style={styles.controls}>
                <GameSessionControls
                  elapsedSeconds={elapsedSeconds}
                  hintsUsed={hintsUsed}
                  isCompleted={
                    placed.length === piecesData.length
                  }
                  onHint={handleHint}
                />
              </View>

              {/* TITLE BOARD */}
              <ImageBackground
                source={TitleBoard}
                resizeMode="stretch"
                style={[
                  styles.titleBoard,
                  {
                    width: Math.min(width * 0.48, 320),
                  },
                ]}
              >
                <Text style={styles.GameText}>
                  Complete The Pattern
                </Text>
              </ImageBackground>

              {/* BOARD */}
              <ImageBackground
                source={SlotBG}
                resizeMode="contain"
                style={[
                  styles.patternBoard,
                  {
                    width: boardWidth,
                    height: boardHeight,
                  },
                ]}
                onLayout={(event) => {
                  setSlotBoxLayout(event.nativeEvent.layout);
                }}
              >
                {slots.map((slot) => {
                  const isHint = showHint === slot.id;

                  return (
                    <View
                      key={slot.id}
                      style={[
                        styles.slot,
                        {
                          left: slot.x,
                          top: slot.y,
                          width: slot.size,
                          height: slot.size,
                        },
                      ]}
                    >
                      <Image
                        source={slot.image}
                        style={styles.animalImage}
                        resizeMode="contain"
                      />

                      {isHint && (
                        <ChalkCircle
                          width={slot.size}
                          height={slot.size}
                        />
                      )}
                    </View>
                  );
                })}
              </ImageBackground>

              {/* ANSWER */}
              <ImageBackground
                source={AnsSlotBG}
                resizeMode="contain"
                style={[
                  styles.answerTray,
                  {
                    width: trayWidth,
                    height: trayHeight,
                  },
                ]}
                onLayout={(event) => {
                  setPieceBoxLayout(event.nativeEvent.layout);
                }}
              >
                {piecesData.map((piece) => (
                  <DraggablePiece
                    key={piece.id}
                    piece={piece}
                    placed={placed}
                    setPlaced={setPlaced}
                    slots={slots}
                    slotBoxLayout={slotBoxLayout}
                    pieceBoxLayout={pieceBoxLayout}
                    showHint={showHint}
                    playCorrect={playCorrect}
                    playWrong={playWrong}
                  />
                ))}
              </ImageBackground>

              {/* CONFETTI */}

              {showCelebration && (
                <ConfettiCannon
                  count={150}
                  origin={{
                    x: width / 2,
                    y: 0,
                  }}
                />
              )}

              {/* HINT ANIMATION */}

              {hintPath && (
                <HintHand path={hintPath} />
              )}

            </View>

            <SettingsButton icon={settingsImg} />

          </GestureHandlerRootView>
        </ImageBackground>
      </SafeAreaView>
    </>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    rowGap: 10,
    paddingHorizontal: 10,
    overflow: "visible",
  },

  controls: {
    position: "absolute",
    top: 25,
    left: -10,
    marginLeft: 15,
    zIndex: 100,
    width: 300,
  },

  titleBoard: {
    height: 58,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 20,
  },

  GameText: {
    color: "#65320e",
    fontSize: 20,
    textAlign: "center",
    fontFamily: Theme.fonts.GroBold,
  },

  patternBoard: {
    position: "relative",
    overflow: "visible",
    zIndex: 1,
  },

  slot: {
    position: "absolute",
    zIndex: 2,
  },

  animalImage: {
    width: "100%",
    height: "100%",
  },

  answerTray: {
    position: "relative",
    overflow: "visible",
    zIndex: 10,
  },

});
