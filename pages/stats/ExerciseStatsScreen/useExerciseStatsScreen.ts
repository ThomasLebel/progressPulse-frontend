import { useState } from 'react';
import { useSelector } from 'react-redux';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { StatsPeriod } from '../../../components/PeriodPicker';
import { RootStackParamList } from '../../../models/navigation';
import { RootState } from '../../../reducers/store.types';
import { filterHistoryByPeriod } from '../ProgressStatsScreen/progressStatsScreen.service';
import {
  getAverageVolumePerSession,
  getBestPerformance,
  getLastPerformance,
  getMuscleGroup,
  getSessionsForExercise,
  getTotalVolume,
  getVolumeChart,
  getVolumeProgression,
} from './exerciseStatsScreen.service';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'exerciseStats'>;
type RoutePropType = RouteProp<RootStackParamList, 'exerciseStats'>;

export function useExerciseStatsScreen(navigation: NavigationProp, route: RoutePropType) {
  const { exerciseName } = route.params;
  const history = useSelector((state: RootState) => state.workoutsHistory.value);
  const [selectedPeriod, setSelectedPeriod] = useState<StatsPeriod>('3months');

  const allSessions = getSessionsForExercise(history, exerciseName);
  const filteredSessions = getSessionsForExercise(
    filterHistoryByPeriod(history, selectedPeriod),
    exerciseName,
  );
  const muscleGroup = getMuscleGroup(allSessions, exerciseName);

  return {
    exerciseName,
    muscleGroup,
    isCardio: muscleGroup === 'Cardio',
    selectedPeriod,
    setSelectedPeriod,
    sessionCount: filteredSessions.length,
    totalVolume: getTotalVolume(filteredSessions, exerciseName),
    averageVolume: getAverageVolumePerSession(filteredSessions, exerciseName),
    volumeChart: getVolumeChart(filteredSessions, exerciseName),
    volumeProgression: getVolumeProgression(filteredSessions, exerciseName),
    lastPerformance: getLastPerformance(allSessions, exerciseName),
    bestPerformance: getBestPerformance(filteredSessions, exerciseName),
    handleBack: () => navigation.goBack(),
  };
}
