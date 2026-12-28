import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomBarSpace } from "../../../components/BottomBarLayout";
import LogoutSheet from "../../../components/LogoutSheet";
import { SettingList } from "../../../components/OptionList";
import { RootStackParamList } from "../../../models/navigation";
import AccountSheet from "./AccountSheet";
import { styles } from "./SettingsScreen.styles";
import { useSettingsScreen } from "./useSettingsScreen";

export default function SettingsScreen({
  navigation,
}: {
  navigation: NativeStackNavigationProp<RootStackParamList>;
}) {
  const { user, accountForm, isLogoutOpen, openLogout, closeLogout, handleGoToSong } =
    useSettingsScreen(navigation);
  const { top } = useSafeAreaInsets();
  const bottomBarSpace = useBottomBarSpace();

  return (
    <View style={[styles.container, { paddingTop: top }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomBarSpace }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title} accessibilityRole="header">
          Réglages
        </Text>

        <Text style={styles.groupTitle} accessibilityRole="header">
          Compte
        </Text>
        <SettingList
          options={[
            {
              icon: "email",
              label: "Email",
              value: user.email ?? "",
              onPress: () => accountForm.open("email"),
            },
            {
              icon: "cadenas",
              label: "Mot de passe",
              value: "••••••••",
              onPress: () => accountForm.open("password"),
            },
            {
              icon: "profil",
              label: "Nom",
              value: user.username ?? "",
              onPress: () => accountForm.open("username"),
            },
          ]}
        />

        <Text style={styles.groupTitle} accessibilityRole="header">
          Minuteur
        </Text>
        <SettingList
          options={[
            { icon: "son", label: "Son", value: user.sound ?? "", onPress: handleGoToSong },
          ]}
        />

        <View style={styles.logout}>
          <SettingList
            options={[{ icon: "quitter", label: "Se déconnecter", onPress: openLogout }]}
          />
        </View>
      </ScrollView>

      <AccountSheet form={accountForm} />
      <LogoutSheet isOpen={isLogoutOpen} onClose={closeLogout} />
    </View>
  );
}
