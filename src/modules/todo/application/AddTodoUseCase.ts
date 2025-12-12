import { UseCase } from '../../../core/usecase/UseCase';
import { Todo } from '../domain/Todo';
import { ITodoRepository } from '../domain/TodoRepository.interface';

interface AddTodoRequest {
  title: string;
}

export class AddTodoUseCase implements UseCase<AddTodoRequest, void> {
  constructor(private readonly repository: ITodoRepository) { }

  async execute(request: AddTodoRequest): Promise<void> {
    const todo = Todo.create({ title: request.title });
    await this.repository.save(todo);
  }
}
