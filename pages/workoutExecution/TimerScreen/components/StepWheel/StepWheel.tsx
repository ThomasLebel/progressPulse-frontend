import { Animated, Text, View } from "react-native";
import Icon from "../../../../../components/Icon";
import { COLORS } from "../../../../../constants/theme";
import { formatDecimal } from "../../../../../utils/format";
import { StepWheelController } from "../../hooks/useStepWheel";
import { getNumberInterpolation, STEPS } from "../../stepWheel.service";
import { CROWN_SIZE, HINT_DISTANCE, styles } from "./StepWheel.styles";

const INTERPOLATIONS = STEPS.map((_, index) => getNumberInterpolation(index));

interface StepWheelProps {
  wheel: StepWheelController;
  /** En kg pour la charge, sans unité pour la résistance. */
  hasUnit: boolean;
}

/** Calque plein écran : assombrit l'écran et affiche les pas en couronne autour du bouton. */
export default function StepWheel({ wheel, hasUnit }: StepWheelProps) {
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
          <Text style={[styles.hint, { top: opened.y - HINT_DISTANCE }]}>
            Glisse pour choisir le pas{hasUnit ? ", en kg" : ""}
          </Text>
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
            <View style={styles.ring} />
            <View style={styles.button}>
              <Icon
                name={opened.sign > 0 ? "plus" : "moins"}
                size={22}
                color={COLORS.onAccent}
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
                  {formatDecimal(step)}
                </Animated.Text>
              );
            })}
          </Animated.View>
        </Animated.View>
      )}
    </View>
  );
}
