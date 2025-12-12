import { UseCase } from '../../../core/usecase/UseCase';
import { Todo } from '../domain/Todo';
import { ITodoRepository } from '../domain/TodoRepository.interface';

export class GetTodosUseCase implements UseCase<void, Todo[]> {
  constructor(private readonly repository: ITodoRepository) { }

  async execute(): Promise<Todo[]> {
    return this.repository.findAll();
  }
}
