import React from "react";
import { Image, Vibration, } from "react-native"; 
import { Gesture, GestureDetector, } from "react-native-gesture-handler"; 
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";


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

type Layout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Props = {
  piece: Piece;
  placed: number[];
  setPlaced: React.Dispatch<
    React.SetStateAction<number[]>
  >;
  slots: Slot[];
  slotBoxLayout: Layout;
  pieceBoxLayout: Layout;
  showHint: number | null;
  playCorrect: () => void;
  playWrong: () => void;
  style?: any;
};

// COMPONENT
export default function DraggablePiece({
  piece,
  placed,
  setPlaced,
  slots,
  slotBoxLayout,
  pieceBoxLayout,
  showHint,
  playCorrect,
  playWrong,
  style: externalStyle,
}: Props) {


  // ANIMATION VALUES
  const translateX = useSharedValue(piece.startX);
  const translateY = useSharedValue(piece.startY);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);


  // STATUS
  const isPlaced = placed.includes(piece.id);
  const isHintPiece = showHint === piece.id;
  const target = slots.find(
    (slot) => slot.id === piece.id
  );


  // CALLBACKS
  const addPlaced = (id: number) => {
    setPlaced((previous) =>
      previous.includes(id)
        ? previous
        : [...previous, id]
    );
  };

  const vibrate = () => {
    Vibration.vibrate(100);
  };

  // DRAG GESTURE
  const gesture = Gesture.Pan()
    .enabled(!isPlaced)

    .onStart(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
    })

    .onUpdate((event) => {
      translateX.value =
        startX.value + event.translationX;
      translateY.value =
        startY.value + event.translationY;
    })

    .onEnd(() => {
  if (
    !target ||
    slotBoxLayout.width === 0 ||
    pieceBoxLayout.width === 0
  ) {
    translateX.value = withSpring(piece.startX);
    translateY.value = withSpring(piece.startY);
    return;
  }

  // PIECE CENTER - SCREEN POSITION
  const pieceCenterX =
    pieceBoxLayout.x +
    translateX.value +
    piece.size / 2;

  const pieceCenterY =
    pieceBoxLayout.y +
    translateY.value +
    piece.size / 2;

  // SLOT CENTER - SCREEN POSITION
  const slotCenterX =
    slotBoxLayout.x +
    target.x +
    target.size / 2;

  const slotCenterY =
    slotBoxLayout.y +
    target.y +
    target.size / 2;

  // DISTANCE
  const dx = pieceCenterX - slotCenterX;
  const dy = pieceCenterY - slotCenterY;

  const distance = Math.sqrt(
    dx * dx + dy * dy
  );

  const dropThreshold = target.size * 0.65;

  if (distance < dropThreshold) {

    // EXACT SLOT POSITION INSIDE TRAY
    const finalX =
      slotBoxLayout.x +
      target.x -
      pieceBoxLayout.x +
      (target.size - piece.size) / 2;

    const finalY =
      slotBoxLayout.y +
      target.y -
      pieceBoxLayout.y +
      (target.size - piece.size) / 2;

    translateX.value = withSpring(finalX);
    translateY.value = withSpring(finalY);

    runOnJS(addPlaced)(piece.id);
    runOnJS(playCorrect)();

  } else {

    runOnJS(vibrate)();
    runOnJS(playWrong)();

    translateX.value = withSpring(piece.startX);
    translateY.value = withSpring(piece.startY);
  }
});

  // ------------------------------------------------
  // ANIMATED STYLE
  // ------------------------------------------------

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: translateX.value,
      },
      {
        translateY: translateY.value,
      },
    ],
  }));

  // ------------------------------------------------
  // RENDER
  // ------------------------------------------------

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={[
          {
            position: "absolute",
            width: piece.size,
            height: piece.size,
            zIndex: isPlaced ? 5 : 20,
            elevation: isPlaced ? 5 : 20,
          },

          externalStyle,

          isHintPiece && {
            elevation: 100,
          },

          animatedStyle,
        ]}
      >
        <Image
          source={piece.image}
          style={{
            width: "100%",
            height: "100%",
          }}
          resizeMode="contain"
        />
      </Animated.View>
    </GestureDetector>
  );
} 
