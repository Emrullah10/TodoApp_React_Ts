import { AddTodoUseCase } from '../../../src/modules/todo/application/AddTodoUseCase';
import { Todo } from '../../../src/modules/todo/domain/Todo';
import { ITodoRepository } from '../../../src/modules/todo/domain/TodoRepository.interface';

// Mock Repository
class MockTodoRepository implements ITodoRepository {
  private todos: Todo[] = [];

  async save(todo: Todo): Promise<void> {
    this.todos.push(todo);
  }
  async findById(id: string): Promise<Todo | null> {
    return this.todos.find((t) => t.id === id) || null;
  }
  async findAll(): Promise<Todo[]> {
    return this.todos;
  }
  async delete(id: string): Promise<void> {
    this.todos = this.todos.filter((t) => t.id !== id);
  }
}

describe('AddTodoUseCase', () => {
  let repository: ITodoRepository;
  let useCase: AddTodoUseCase;

  beforeEach(() => {
    repository = new MockTodoRepository();
    useCase = new AddTodoUseCase(repository);
  });

  it('should add a new todo successfully', async () => {
    await useCase.execute({ title: 'New Task' });
    const todos = await repository.findAll();
    expect(todos).toHaveLength(1);
    expect(todos[0].title).toBe('New Task');
  });

  it('should throw error if title is empty', async () => {
    await expect(useCase.execute({ title: '' })).rejects.toThrow('Title cannot be empty');
  });
});
