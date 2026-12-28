import { useDispatch, useSelector } from 'react-redux';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StatsPeriod } from '../../../components/PeriodPicker';
import { RootStackParamList } from '../../../models/navigation';
import { RootState } from '../../../reducers/store.types';
import { setStatsPeriod } from '../../../reducers/user';
import {
  filterHistoryByPeriod,
  getMostFrequentExercises,
} from '../ProgressStatsScreen/progressStatsScreen.service';

type AllExercisesNavigationProp = NativeStackNavigationProp<RootStackParamList, 'allExercises'>;
type AllExercisesRouteProp = RouteProp<RootStackParamList, 'allExercises'>;

export function useAllExercisesScreen(
  navigation: AllExercisesNavigationProp,
  route: AllExercisesRouteProp,
) {
  const dispatch = useDispatch();
  const history = useSelector((state: RootState) => state.workoutsHistory.value);
  const selectedPeriod = useSelector((state: RootState) => state.user.value.statsPeriod ?? 'month');

  const title: string = route.params?.title ?? 'Tous les exercices';

  const allExercises = getMostFrequentExercises(filterHistoryByPeriod(history, selectedPeriod));
  const muscleGroup = route.params?.muscleGroup;
  const exercises = muscleGroup
    ? allExercises.filter((e) => e.muscleGroupe.toLowerCase() === muscleGroup.toLowerCase())
    : allExercises;

  function handlePress(exerciseName: string) {
    navigation.navigate('exerciseStats', { exerciseName });
  }

  function handleSetPeriod(period: StatsPeriod) {
    dispatch(setStatsPeriod(period));
  }

  function handleBack() {
    navigation.goBack();
  }

  return {
    title,
    exercises,
    selectedPeriod,
    handleSetPeriod,
    handlePress,
    handleBack,
  };
}
