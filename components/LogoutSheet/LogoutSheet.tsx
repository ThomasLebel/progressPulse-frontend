import { NavigationProp, useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { RootStackParamList } from "../../models/navigation";
import { logout } from "../../reducers/user";
import { removeAllWorkout } from "../../reducers/workouts";
import { resetWorkoutsHistory } from "../../reducers/workoutsHistory";
import ConfirmSheet from "../ConfirmSheet";

interface LogoutSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Confirmation commune à « Quitter » et à « Se déconnecter ». */
export default function LogoutSheet({ isOpen, onClose }: LogoutSheetProps) {
  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  function handleLogout() {
    onClose();
    dispatch(removeAllWorkout());
    dispatch(resetWorkoutsHistory());
    dispatch(logout(undefined));
    navigation.navigate("Signin", undefined, { pop: true });
  }

  return (
    <ConfirmSheet
      isOpen={isOpen}
      title="Te déconnecter ?"
      text="Tu devras te reconnecter pour retrouver tes séances."
      confirmLabel="Se déconnecter"
      isDanger
      onClose={onClose}
      onConfirm={handleLogout}
    />
  );
}
