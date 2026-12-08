import BackButton from "@/components/ButtonCompo/BackButton";
import SettingsButton from "@/components/ButtonCompo/SettingsButton";
import LandscapeLock from "@/components/ui/ScreenOrientation";
import { ROUTES } from "@/constants/routes";
import { Asset } from "expo-asset";
import { AudioPlayer, createAudioPlayer } from "expo-audio";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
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
import ChalkCircle from "../../../components/AnimationCompo/Hinthand";
import {
  GameSessionControls,
  useGameSession,
} from "../../../components/GameCompo/GameSession";
import { commonStyles } from "../../../constants/globalStyle";
import { Theme } from "../../../constants/theme";
import DraggablePiece from "./DraggablePiece";

// PRELOAD IMAGES
const bgImg = require("@/assets/images/GameElements/PuzzleGameBG.png");
const SlotBG = require("@/assets/images/SlotBG.png");
const TitleBoard = require("@/assets/images/TitleBoard.png");
const settingsImg = require("@/assets/images/settingButton.png");
const BackButtonIcon = require("@/assets/images/BackButton.png");
// const OverlayImage = require("@/assets/images/OverlayGame.png");
const dinoimg = require("@/assets/images/dino-img01.png");
const roundSlot = require("@/assets/images/roundSlot.png");

const SIZE = 100;
//TYPES
export type Slot = {
  id: number;
  x: number;
  y: number;
  image: any;
  width: number;
  height: number;
};
export type Piece = {
  id: number;
  image: any;
  startX: number;
  startY: number;
  width: number;
  height: number;
};
export type FullPiece = {
  id: number;
  x: number;
  y: number;
  image: any;
  width: number;
  height: number;
};
export type GameData = {
  slots: Slot[];
  pieces: Piece[];
  fullpieces: FullPiece[];
};

// Game Logic
export default function PuzzleGame({
  game,
  currentLevel,
}: {
  game: GameData;
  currentLevel: number;
}) {
  const { width, height } = useWindowDimensions();

  const BASE_WIDTH = 844;
  const BASE_HEIGHT = 390;

  const scale = Math.min(
    width / BASE_WIDTH,
    height / BASE_HEIGHT
  );

  const s = (value: number) => value * scale;

  const router = useRouter();
  const { slots, fullpieces, pieces: piecesData } = game;
  const {
    elapsedSeconds, 
    hintsUsed,
    tryUseHint,
    completeGame,
  } = useGameSession(`puzzle-${currentLevel}`, {
    gameCategoryName: "Cognative",
    gameName: `Complete The Picture Level ${currentLevel}`,
  });
  const [hintPath, setHintPath] = useState<{
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
  } | null>(null);
  const [showHint, setShowHint] = useState<number | null>(null);
  const [slotBoxLayout, setSlotBoxLayout] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const [pieceBoxLayout, setPieceBoxLayout] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const [placed, setPlaced] = useState<number[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);

  // Sounds
  const correctSoundRef = useRef<AudioPlayer | null>(null);
  const wrongSoundRef = useRef<AudioPlayer | null>(null);
  const winSoundRef = useRef<AudioPlayer | null>(null);

  useEffect(() => {
    Asset.loadAsync([
      bgImg,
      TitleBoard,
      SlotBG,
      settingsImg,
      BackButtonIcon,
      dinoimg,
      roundSlot,
    ]);

    const correctPlayer = createAudioPlayer(
      require("../../../assets/musics/Correct.mp3"),
    );

    const wrongPlayer = createAudioPlayer(
      require("../../../assets/musics/Wrong.mp3"),
    );

    const winPlayer = createAudioPlayer(
      require("../../../assets/musics/Win.mp3"),
    );

    correctSoundRef.current = correctPlayer;
    wrongSoundRef.current = wrongPlayer;
    winSoundRef.current = winPlayer;

    return () => {
      correctPlayer.remove();
      wrongPlayer.remove();
      winPlayer.remove();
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

  const routes = [
    ROUTES.PUZZLE.PUZZLE_1,
    ROUTES.PUZZLE.PUZZLE_2,
    ROUTES.PUZZLE.PUZZLE_3,
    ROUTES.PUZZLE.PUZZLE_4,
    ROUTES.PUZZLE.PUZZLE_5,
    ROUTES.PUZZLE.PUZZLE_6,
    ROUTES.PUZZLE.PUZZLE_7,
  ] as const;

  useEffect(() => {
    if (placed.length === game.pieces.length) {
      const result = completeGame();
      if (!result) return;
      console.log("Game completion payload:", result);

      playWin();

      setShowCelebration(true); //START CONFETTI

      setTimeout(() => {
        setShowCelebration(false); // stop it

        if (currentLevel >= routes.length) {
          router.replace(ROUTES.SHAPESORTING.SHAPESORTING_1);
        } else {
          router.replace(routes[currentLevel]);
        }
      }, 5000); // give time for animation
    }
  }, [placed, completeGame]);

  return (
    <>
      <LandscapeLock />

      <SafeAreaView style={styles.safeArea} edges={["left", "right"]}>
        <BackButton icon={BackButtonIcon} />
        <ImageBackground
          source={bgImg}
          style={commonStyles.absoluteFill}
          resizeMode="cover"
        >
          <GestureHandlerRootView style={{ flex: 1 }}>
            {/* <View style={styles.container}> */}
            <View
              style={[
                styles.container,
                {
                  width: BASE_WIDTH * scale,
                  // height: BASE_HEIGHT * scale,
                  height: "100%",
                  left: (width - BASE_WIDTH * scale) / 2,
                  // top: (height - BASE_HEIGHT * scale) / 2,
                  top: 21,
                },
              ]}
            >
              <GameSessionControls
                elapsedSeconds={elapsedSeconds}
                hintsUsed={hintsUsed}
                isCompleted={placed.length === piecesData.length}
                onHint={() => {
                  const remaining = piecesData.find(
                    (p) => !placed.includes(p.id),
                  );
                  if (!remaining) return;

                  const target = slots.find((s) => s.id === remaining.id);
                  if (!target) return;
                  if (!tryUseHint()) return;
                  setShowHint(remaining.id);

                  // calculate global positions
                  const fromX = pieceBoxLayout.x + remaining.startX;
                  const fromY = pieceBoxLayout.y + remaining.startY;

                  const toX = slotBoxLayout.x + target.x;
                  const toY = slotBoxLayout.y + target.y;

                  setHintPath({ fromX, fromY, toX, toY });

                  setTimeout(() => {
                    setShowHint(null);
                    setHintPath(null);
                  }, 4000);
                }}
              />

              {/* LEFT: PIECE BOX */}
              <View
                style={[
                  styles.pieceBox,
                  // { width: width * 0.2, height: height * 0.64 },
                  { width: s(170), height: s(250), },
                ]}
                onLayout={(e) => {
                  setPieceBoxLayout(e.nativeEvent.layout);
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
              </View>

              {/* Center: SLOT BOX */}
              <View
                // source={SlotBG}
                style={styles.slotBox}
                // resizeMode="cover"
                onLayout={(e) => {
                  setSlotBoxLayout(e.nativeEvent.layout);
                }}
              >
                <ImageBackground
                  resizeMode="contain"
                  source={TitleBoard}
                  style={styles.TextBoard}
                >
                  <Text
                    style={[
                      styles.GameText,
                      {
                        color: Theme.color.GameText,
                        fontFamily: Theme.fonts.GroBold,
                      },
                    ]}
                  >
                    Complete The Picture
                  </Text>
                </ImageBackground>

                <ImageBackground
                  style={[
                    styles.SlotBG,
                    // { width: width * 0.43, height: height * 0.88 },
                    { width: s(360), height: s(330), },
                  ]}
                  source={SlotBG}
                  resizeMode="contain"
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
                            width: slot.width,
                            height: slot.height,
                          },
                        ]}
                      >
                        <Image
                          source={slot.image}
                          style={{ width: "100%", height: "100%" }}
                          resizeMode="contain"
                        />

                        {/* Chalk Animation */}
                        {isHint && (
                          <ChalkCircle
                            width={slot.width}
                            height={slot.height}
                          />
                        )}
                      </View>
                    );
                  })}
                </ImageBackground>
              </View>

              {/* new right: BOX */}
              <View
                style={[
                  styles.pieceBox,
                  // { width: width * 0.2, height: height * 0.64 },
                  { width: s(170), height: s(250), },
                ]}
              >
                {/* <Image
                  source={roundSlot}
                  style={{ width: width * 0.16, height: height * 0.347, left: 30, top: -16 }}
                  resizeMode="contain"
                /> */}
                <Image
                  source={roundSlot}
                  style={{ width: s(140), height: s(140), top: s(-25), alignSelf: "center", }}
                  resizeMode="contain"
                />
                {fullpieces.map((fullpiece) => {
                  return (
                    <View
                      key={fullpiece.id}
                      style={[
                        {
                          position: "absolute",
                          left: fullpiece.x,
                          top: fullpiece.y,
                          width: fullpiece.width,
                          height: fullpiece.height,
                        },
                      ]}
                    >
                      <Image
                        source={fullpiece.image}
                        style={{ width: "100%", height: "100%" }}
                        resizeMode="contain"
                      />
                    </View>
                  );
                })}
                {/* <Image
                  source={dinoimg}
                  style={{ width: 166, height: 209, left: -46, bottom: 40 }}
                  resizeMode="contain"
                /> */}
                <Image
                  source={dinoimg}
                  style={{ width: s(153), height: s(190), position: "absolute", left: s(-46), bottom: s(-45), }}
                  resizeMode="contain"
                />
              </View>

              {placed.length === piecesData.length && (
                <Text style={styles.winText}></Text>
              )}
              {showCelebration && (
                <ConfettiCannon
                  count={150}
                  origin={{ x: width / 2, y: 0 }} // center top
                  // fadeOut
                />
              )}
              {hintPath && <HintHand path={hintPath} />}
            </View>
            {/* <Image
      source={OverlayImage}
        style={styles.Overlayer}
      resizeMode="contain"
    /> */}
            <SettingsButton icon={settingsImg} />
          </GestureHandlerRootView>
        </ImageBackground>
      </SafeAreaView>
    </>
  );
}

// HintHand

function HintHand({
  path,
}: {
  path: { fromX: number; fromY: number; toX: number; toY: number };
}) {
  const translateX = useSharedValue(path.fromX);
  const translateY = useSharedValue(path.fromY);

  // Move from piece → slot
  useEffect(() => {
    const loop = () => {
      // move to slot
      translateX.value = withSpring(path.toX);
      translateY.value = withSpring(path.toY);

      // then go back to piece
      setTimeout(() => {
        translateX.value = withSpring(path.fromX);
        translateY.value = withSpring(path.fromY);

        // repeat again
        setTimeout(loop, 1000);
      }, 1500);
    };

    // start from piece
    translateX.value = path.fromX;
    translateY.value = path.fromY;

    loop();

    return () => {
      // cleanup: stop animation when unmount
      translateX.value = path.fromX;
      translateY.value = path.fromY;
    };
  }, [path]);

  const style = useAnimatedStyle(() => ({
    top: 0,
    left: 0,
    position: "absolute",
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return (
    <Animated.Text
      style={[
        style,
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

// STYLES
const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  slotText: { color: "white", fontSize: 12, textAlign: "center" },
  // container: { position: "relative", flex: 1, flexDirection: "row", justifyContent: "space-evenly", alignItems: "center", marginTop: 20, marginRight: 10, marginLeft: 10, },
  container: {
  position: "absolute",
  flexDirection: "row",
  justifyContent: "space-evenly",
  alignItems: "center",
},
  slotBox: { borderWidth: 2, borderColor: "#00000000", position: "relative", zIndex: 0, },
  SlotBG: { width: "100%", height: "100%" },
  GameText: { position: "absolute", width: "auto", height: 45, left: 0, right: 0, margin: "auto", top: 8, textAlign: "center", fontSize: 20, },
  TextBoard: { position: "absolute", width: "auto", height: 45, left: 0, right: 0, margin: "auto", zIndex: 99999, top: -20, textAlign: "center", flex: 1, alignItems: "center", justifyContent: "center", },
  pieceBox: { position: "relative", zIndex: 9 },
  slot: { position: "absolute", width: SIZE, height: SIZE },
  piece: { position: "absolute", width: SIZE, height: SIZE, borderRadius: 10 },
  winText: { position: "absolute", bottom: 50, alignSelf: "center", color: "white", fontSize: 24, },
  hintSlot: { borderWidth: 0, borderColor: "gold", boxShadow: "0px 0px 100px yellow", elevation: 10, borderRadius: 100, backgroundColor: "#ffd9001f", },
  hintPiece: { borderWidth: 0, borderColor: "gold", boxShadow: "0px 0px 100px gold", elevation: 100, backgroundColor: "#ffd9001f", borderRadius: 100, },
  // Overlayer:{position: "absolute", right: 0, bottom: 0,},
  ChalkRound: {},
});
