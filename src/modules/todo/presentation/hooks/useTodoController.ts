import { useCallback, useEffect, useState } from 'react';
import { addTodoUseCase, getTodosUseCase, toggleTodoUseCase } from '../../../../core/di/Dependencies';
import { Todo } from '../../domain/Todo';

export const useTodoController = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTodos = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getTodosUseCase.execute();
      setTodos(data);
    } catch (e) {
      setError('Failed to load todos');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addTodo = async (title: string) => {
    try {
      await addTodoUseCase.execute({ title });
      await loadTodos();
    } catch (e: any) {
      setError(e.message || 'Failed to add todo');
      throw e;
    }
  };

  const toggleTodo = async (id: string) => {
    try {
      // Optimistic update
      setTodos(prev => prev.map(t => {
        if (t.id === id) {
          return { ...t, isCompleted: !t.isCompleted } as Todo; // Quick dirty cast or use clone if method available
          // Better: re-fetch. But for UI snap refetch might be slow.
          // Since Todo is a class instance, we can't just spread it if methods are lost?
          // No, spread copies properties. But methods are on prototype.
          // If we spread, we lose prototype chain if not careful?
          // Actually `t` is instance of Todo. `{...t}` creates a plain object.
          // TodoItem uses `todo.title` (prop) and `todo.isCompleted`.
          // But if TodoItem calls `todo.toggleCompletion` it might fail if we pass plain object.
          // But TodoItem calls `onToggle` prop which calls `toggleTodo` hook.
          // So passing plain object to TodoItem for *display* is fine.
        }
        return t;
      }));
      await toggleTodoUseCase.execute({ id });
      await loadTodos();
    } catch (e: any) {
      setError(e.message);
    }
  }

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  return {
    todos,
    isLoading,
    error,
    addTodo,
    toggleTodo,
    refreshTodos: loadTodos
  };
};
