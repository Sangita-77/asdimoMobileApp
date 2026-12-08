
import Background from "@/components/ui/LoginBackground";
import { ReactNode } from "react";
import {
  ImageSourcePropType,
  StyleSheet,
  View,
} from "react-native";

import { commonStyles } from "../../constants/globalStyle";

interface SharedBackgroundProps {
  children: ReactNode;
  dinoImage?: ImageSourcePropType;
  Imagebackground?: ImageSourcePropType;
}

export default function SharedBackground({
  children,
  dinoImage,
  Imagebackground,
}: SharedBackgroundProps) {
  return (
    <View style={styles.container}>
      {/* Background layer */}
      <Background
        dinoImage={dinoImage}
        Imagebackground={Imagebackground}
      />

      {/* Screen content layer */}
      <View style={styles.content} pointerEvents="box-none">
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    ...commonStyles.absoluteFill,
    zIndex: 100,
  },
});
