import { ReactNode } from "react";
import { View } from "react-native";
import ExerciseSetupScreen from "./ExerciseSetupScreen";
import { useCatalogSync } from "./hooks/useCatalogSync";

interface ExerciseSetupGateProps {
  children: ReactNode;
}

/** Affiche l'app, recouverte par l'écran de préparation tant que celle-ci n'est pas finie. */
export default function ExerciseSetupGate({ children }: ExerciseSetupGateProps) {
  const catalogSync = useCatalogSync();

  return (
    <>
      <View style={{ flex: 1 }} aria-hidden={catalogSync.isBlocking}>
        {children}
      </View>
      {catalogSync.isBlocking && (
        <ExerciseSetupScreen
          hasFailed={catalogSync.hasFailed}
          onRetry={catalogSync.retry}
          onSkip={catalogSync.skip}
        />
      )}
    </>
  );
}
