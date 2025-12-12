import { Todo } from "../../../src/modules/todo/domain/Todo";

describe('Todo Entity', () => {
  it('should create a valid Todo', () => {
    const todo = Todo.create({ title: 'Test Todo' });
    expect(todo.id).toBeDefined();
    expect(todo.title).toBe('Test Todo');
    expect(todo.isCompleted).toBe(false);
    expect(todo.createdAt).toBeInstanceOf(Date);
  });

  it('should throw error if title is empty', () => {
    expect(() => Todo.create({ title: '' })).toThrow('Title cannot be empty');
  });

  it('should toggle completion status', () => {
    const todo = Todo.create({ title: 'Test Todo' });
    todo.toggleCompletion();
    expect(todo.isCompleted).toBe(true);
    todo.toggleCompletion();
    expect(todo.isCompleted).toBe(false);
  });
});
