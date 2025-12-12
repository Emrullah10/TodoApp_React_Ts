import { AddTodoUseCase } from '../../modules/todo/application/AddTodoUseCase';
import { GetTodosUseCase } from '../../modules/todo/application/GetTodosUseCase';
import { AsyncStorageTodoRepository } from '../../modules/todo/infrastructure/AsyncStorageTodoRepository';

import { ToggleTodoUseCase } from '../../modules/todo/application/ToggleTodoUseCase';

// Singleton instances
const todoRepository = new AsyncStorageTodoRepository();

export const addTodoUseCase = new AddTodoUseCase(todoRepository);
export const getTodosUseCase = new GetTodosUseCase(todoRepository);
export const toggleTodoUseCase = new ToggleTodoUseCase(todoRepository);

// We can add more use cases here
