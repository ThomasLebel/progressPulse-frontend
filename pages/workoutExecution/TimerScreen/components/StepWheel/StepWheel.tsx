import Feather from "@expo/vector-icons/Feather";
import { Animated, View } from "react-native";

import { COLORS } from "../../../../../constants/theme";
import { StepWheelController } from "../../hooks/useStepWheel";
import {
  formatWeight,
  getNumberInterpolation,
  STEPS,
} from "../../stepWheel.service";
import { CROWN_SIZE, styles } from "./StepWheel.styles";

const INTERPOLATIONS = STEPS.map((_, index) => getNumberInterpolation(index));

interface StepWheelProps {
  wheel: StepWheelController;
}

/** Calque plein écran : assombrit l'écran et affiche les pas en couronne autour du bouton. */
export default function StepWheel({ wheel }: StepWheelProps) {
  const { opened, position, appearance } = wheel;

  return (
    <View
      ref={wheel.layerRef}
      collapsable={false}
      style={styles.layer}
      pointerEvents={opened ? "auto" : "none"}
      onStartShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={wheel.pressLayer}
      onResponderMove={wheel.moveFinger}
      onResponderRelease={wheel.releaseLayer}
      onResponderTerminate={wheel.close}
    >
      {opened && (
        <Animated.View style={[styles.content, { opacity: appearance }]}>
          <View style={styles.scrim} />
          <Animated.View
            style={[
              styles.crown,
              {
                left: opened.x - CROWN_SIZE / 2,
                top: opened.y - CROWN_SIZE / 2,
                transform: [
                  {
                    scale: appearance.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.6, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.ring}>
              <View style={styles.marker} />
            </View>
            <View style={styles.button}>
              <Feather
                name={opened.sign > 0 ? "plus" : "minus"}
                size={22}
                color={COLORS.background}
              />
            </View>

            {STEPS.map((step, index) => {
              const { inputRange, x, y, scale, opacity } =
                INTERPOLATIONS[index];
              return (
                <Animated.Text
                  key={step}
                  allowFontScaling={false}
                  style={[
                    styles.number,
                    index === wheel.aimedIndex && styles.numberAimed,
                    {
                      opacity: position.interpolate({
                        inputRange,
                        outputRange: opacity,
                      }),
                      transform: [
                        {
                          translateX: position.interpolate({
                            inputRange,
                            outputRange: x,
                          }),
                        },
                        {
                          translateY: position.interpolate({
                            inputRange,
                            outputRange: y,
                          }),
                        },
                        {
                          scale: position.interpolate({
                            inputRange,
                            outputRange: scale,
                          }),
                        },
                      ],
                    },
                  ]}
                >
                  {formatWeight(step)}
                </Animated.Text>
              );
            })}
          </Animated.View>
        </Animated.View>
      )}
    </View>
  );
}
