import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../../core/components/Button';
import { TextInput } from '../../../../core/components/TextInput';
import { theme } from '../../../../core/theme/Theme';
import { TodoItem } from '../components/TodoItem';
import { useTodoController } from '../hooks/useTodoController';

export const HomeScreen = () => {
  const { todos, isLoading, error, addTodo, toggleTodo } = useTodoController();
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const navigation = useNavigation();

  const handleAddTodo = async () => {
    if (!newTodoTitle.trim()) return;
    await addTodo(newTodoTitle);
    setNewTodoTitle('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="What needs to be done?"
          value={newTodoTitle}
          onChangeText={setNewTodoTitle}
          style={styles.input}
        />
        <Button
          title="Add"
          onPress={handleAddTodo}
          disabled={!newTodoTitle.trim()}
          style={styles.addButton}
        />
      </View>

      <View style={{ marginBottom: theme.spacing.m }}>
        <Button
          title="Open Focus Timer"
          onPress={() => navigation.navigate('Pomodoro' as never)}
          variant="secondary"
        />
      </View>

      {isLoading && todos.length === 0 ? (
        <ActivityIndicator color={theme.colors.primary} size="large" />
      ) : (
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TodoItem
              todo={item}
              onToggle={() => toggleTodo(item.id)}
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No tasks yet. Add one above!</Text>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.m,
  },
  inputContainer: {
    marginBottom: theme.spacing.l,
    flexDirection: 'row',
    alignItems: 'flex-start', // Align vertically
  },
  input: {
    flex: 1,
    marginRight: theme.spacing.s,
  },
  addButton: {
    height: 50, // Match typical input height roughly or align better
    justifyContent: 'center',
    paddingVertical: 14, // Manual alignment
    marginTop: 0,
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
  },
  emptyText: {
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
    fontSize: theme.typography.sizes.body,
  },
});
