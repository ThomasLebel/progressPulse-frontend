import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Empêche l'affichage d'une bannière quand l'app est au premier plan —
// on gère la fin du timer directement dans l'écran du minuteur.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: false,
    shouldShowBanner: false,
    shouldShowList: false,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermissions(): Promise<void> {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("timer", {
      name: "Minuteur",
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
    });
  }
  await Notifications.requestPermissionsAsync();
}

interface TimerNotificationData {
  exerciseID: string;
  workoutID: string;
}

/** Une opération à la fois : des appuis rapprochés sur +15 ne laissent qu'une notification. */
let queue: Promise<void> = Promise.resolve();

function enqueue(task: () => Promise<unknown>): Promise<void> {
  // Sans notification, le minuteur marche quand même.
  queue = queue.then(task).then(
    () => undefined,
    () => undefined,
  );
  return queue;
}

/** Programme la notification de fin à la place de la précédente. */
export function scheduleTimerNotification(
  endsAt: number,
  isCardio: boolean,
  data: TimerNotificationData,
): Promise<void> {
  return enqueue(async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
      content: {
        title: isCardio ? "ProgressPulse — Temps écoulé" : "ProgressPulse — Repos terminé",
        body: isCardio
          ? "La durée visée est atteinte — retourne dans l'app"
          : "Le repos est terminé — retourne dans l'app",
        data: { ...data },
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: Math.max(1, Math.round((endsAt - Date.now()) / 1000)),
        channelId: "timer",
      },
    });
  });
}

/** Le minuteur est le seul à programmer des notifications. */
export function cancelTimerNotifications(): Promise<void> {
  return enqueue(() => Notifications.cancelAllScheduledNotificationsAsync());
}
