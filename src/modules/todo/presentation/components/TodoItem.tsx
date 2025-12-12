import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../../../../core/theme/Theme';
import { Todo } from '../../domain/Todo';

interface Props {
  todo: Todo;
  onToggle: () => void;
  onDelete?: () => void;
}

export const TodoItem: React.FC<Props> = ({ todo, onToggle, onDelete }) => {
  return (
    <View style={styles.container}>
      <Pressable onPress={onToggle} style={styles.content}>
        <View style={[styles.checkbox, todo.isCompleted && styles.checkboxChecked]}>
          {/* Simple checkmark simulation */}
          {todo.isCompleted && <View style={styles.checkmark} />}
        </View>
        <Text style={[styles.title, todo.isCompleted && styles.titleCompleted]}>
          {todo.title}
        </Text>
      </Pressable>
      {/* Optional: Add Delete Button here or swipe */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.s,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.round,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    marginRight: theme.spacing.m,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: theme.colors.primary,
  },
  checkmark: {
    width: 10,
    height: 10,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.round,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.body,
  },
  titleCompleted: {
    color: theme.colors.textSecondary,
    textDecorationLine: 'line-through',
  },
});
