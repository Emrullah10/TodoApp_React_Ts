import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo } from '../domain/Todo';
import { ITodoRepository } from '../domain/TodoRepository.interface';

const STORAGE_KEY = '@todos_v1';

export class AsyncStorageTodoRepository implements ITodoRepository {
  async save(todo: Todo): Promise<void> {
    const todos = await this.findAll();
    const existingIndex = todos.findIndex((t) => t.id === todo.id);
    if (existingIndex >= 0) {
      todos[existingIndex] = todo;
    } else {
      todos.push(todo);
    }
    await this.persist(todos);
  }

  async findById(id: string): Promise<Todo | null> {
    const todos = await this.findAll();
    return todos.find((t) => t.id === id) || null;
  }

  async findAll(): Promise<Todo[]> {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (!json) return [];
      const rawData = JSON.parse(json);
      return rawData.map((item: any) =>
        Todo.restore({
          id: item.id,
          title: item.title,
          isCompleted: item.isCompleted,
          createdAt: new Date(item.createdAt),
        })
      );
    } catch (e) {
      console.error('Failed to load todos', e);
      return [];
    }
  }

  async delete(id: string): Promise<void> {
    let todos = await this.findAll();
    todos = todos.filter((t) => t.id !== id);
    await this.persist(todos);
  }

  private async persist(todos: Todo[]): Promise<void> {
    const data = JSON.stringify(todos);
    await AsyncStorage.setItem(STORAGE_KEY, data);
  }
}
