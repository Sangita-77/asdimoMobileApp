import { useState } from "react";
import { View, Text, Pressable, useWindowDimensions, ImageBackground, Image } from "react-native";
import { Theme } from "@/constants/theme";

import styles from "@/app/Games/Cognative/ConceptDevelopement/FullandEmpty.styles";
import type { TouchGameProps } from "./TouchGame.type";
import { getDynamicStyles, commonStyles } from  "@/constants/globalStyle";

export default function TouchGame({
  elementBG,
  levels,
  onComplete,
  onLevelChange,
}: TouchGameProps) {
  const { width } = useWindowDimensions();
  const dynamicStyles = getDynamicStyles(width);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [message, setMessage] = useState("");

  const level = levels[currentLevel];

  const handleTouch = (id: string) => {
    if (id === level.correctAnswer) {
      setMessage("Correct! 🎉");

      if (currentLevel === levels.length - 1) {
        setMessage("All Levels Completed!");
        onComplete?.();
        return;
      }

      const nextLevel = currentLevel + 1;

      setTimeout(() => {
        setCurrentLevel(nextLevel);
        setMessage("");
        onLevelChange?.(nextLevel + 1);
      }, 700);
    } else {
      setMessage("Try Again!");
    }
  };

  if (!level) {
    return (
      <View style={dynamicStyles.FormWrap}>
        <Text>No game levels defined.</Text>
      </View>
    );
  }

  return (
    <View style={dynamicStyles.FormWrap}>
      <View style={styles.categoryBg}>
        <Text
          style={[
            styles.GameText,
            {
              color: Theme.color.GameText,
              fontFamily: Theme.fonts.GroBold,
            },
          ]}
        >
          {level.title}
        </Text>
      </View>

      {/* <Text style={styles.instruction}>
        {level.instruction}
      </Text> */}

      <View style={styles.elements}>
        {level.elements.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => handleTouch(item.id)}
            style={({ pressed }) => [
              styles.element
              ,
              {
                // backgroundColor: item.color,
                // borderRadius:
                //   item.shape === "circle" ? 100 : 15,
                transform: [{ scale: pressed ? 0.9 : 1 }],
              },
              
            ]}
          >
          {elementBG ? (
            <ImageBackground
                source={elementBG}
                style={[ commonStyles.absoluteFill, styles.element, ]}
                resizeMode="contain"
            >
              {/* <Text style={styles.emoji}>
                {item.label}
              </Text> */}
              <Image source={item.elementimage} style={styles.elementimage} resizeMode="contain" />
            </ImageBackground>
          ) : (
            <View style={styles.element}>
              <Image source={item.elementimage} style={styles.elementimage} resizeMode="contain" />
            </View>
          )}

          </Pressable>
        ))}

      </View>

      {/* <Text style={styles.message}>{message}</Text> */}
    </View>
  );
}
