import { useState } from "react";
import { useSelector } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import { useAccountForm } from "./useAccountForm";

export function useSettingsScreen(navigation: NativeStackNavigationProp<RootStackParamList>) {
  const user = useSelector((state: RootState) => state.user.value);
  const accountForm = useAccountForm();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  return {
    user,
    accountForm,
    isLogoutOpen,
    openLogout: () => setIsLogoutOpen(true),
    closeLogout: () => setIsLogoutOpen(false),
    handleGoToSong: () => navigation.navigate("song"),
  };
}
