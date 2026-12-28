import { useDispatch, useSelector } from 'react-redux';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StatsPeriod } from '../../../components/PeriodPicker';
import { RootStackParamList } from '../../../models/navigation';
import { RootState } from '../../../reducers/store.types';
import { setStatsPeriod } from '../../../reducers/user';
import {
  filterHistoryByPeriod,
  getMostFrequentWorkouts,
} from '../ProgressStatsScreen/progressStatsScreen.service';

type AllWorkoutsNavigationProp = NativeStackNavigationProp<RootStackParamList, 'allWorkouts'>;

export function useAllWorkoutsScreen(navigation: AllWorkoutsNavigationProp) {
  const dispatch = useDispatch();
  const history = useSelector((state: RootState) => state.workoutsHistory.value);
  const selectedPeriod = useSelector((state: RootState) => state.user.value.statsPeriod ?? 'month');

  const workouts = getMostFrequentWorkouts(filterHistoryByPeriod(history, selectedPeriod));

  function handlePress(workoutName: string) {
    navigation.navigate('historyWorkout', { workoutName });
  }

  function handleSetPeriod(period: StatsPeriod) {
    dispatch(setStatsPeriod(period));
  }

  function handleBack() {
    navigation.goBack();
  }

  return {
    workouts,
    selectedPeriod,
    handleSetPeriod,
    handlePress,
    handleBack,
  };
}
