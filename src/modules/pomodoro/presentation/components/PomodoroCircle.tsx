import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../../../../core/theme/Theme';

interface Props {
  remainingSeconds: number;
  totalSeconds: number;
  size?: number;
}

export const PomodoroCircle: React.FC<Props> = ({ remainingSeconds, totalSeconds, size = 250 }) => {
  const progress = remainingSeconds / totalSeconds;
  // Simple visual representation: A circle with text.
  // For actual circular progress, we'd need SVG or a library.
  // We will stick to a nice border style for now.

  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      <View style={[
        styles.innerCircle,
        {
          width: size - 20,
          height: size - 20,
          borderRadius: (size - 20) / 2,
          borderColor: calculateColor(progress),
        }
      ]}>
        {/* We can animate this View's border or background */}
        <Text style={styles.timeText}>{formatTime(remainingSeconds)}</Text>
      </View>
    </View>
  );
};

function calculateColor(progress: number) {
  if (progress > 0.5) return theme.colors.primary;
  if (progress > 0.2) return theme.colors.warning;
  return theme.colors.error;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  innerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 8,
    backgroundColor: theme.colors.background,
  },
  timeText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.h1,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  }
});
