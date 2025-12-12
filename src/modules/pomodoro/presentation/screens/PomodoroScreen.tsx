import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../../core/components/Button';
import { theme } from '../../../../core/theme/Theme';
import { TimerStatus } from '../../domain/PomodoroTimer';
import { PomodoroCircle } from '../components/PomodoroCircle';
import { usePomodoroController } from '../hooks/usePomodoroController';

export const PomodoroScreen = () => {
  const { remainingSeconds, totalDuration, status, start, pause, stop } = usePomodoroController();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Focus Timer</Text>

      <View style={styles.timerContainer}>
        <PomodoroCircle remainingSeconds={remainingSeconds} totalSeconds={totalDuration} />
      </View>

      <View style={styles.controls}>
        {status === TimerStatus.RUNNING ? (
          <Button title="Pause" onPress={pause} variant="secondary" style={styles.button} />
        ) : (
          <Button title="Start" onPress={start} variant="primary" style={styles.button} />
        )}

        <Button title="Stop" onPress={stop} variant="text" style={styles.button} />
      </View>

      <Text style={styles.statusText}>Status: {status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    padding: theme.spacing.l,
  },
  title: {
    fontSize: theme.typography.sizes.h2,
    color: theme.colors.text,
    marginBottom: theme.spacing.xl,
    fontWeight: 'bold',
  },
  timerContainer: {
    marginBottom: theme.spacing.xl,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    marginHorizontal: theme.spacing.s,
    minWidth: 100,
  },
  statusText: {
    marginTop: theme.spacing.l,
    color: theme.colors.textSecondary,
  }
});
