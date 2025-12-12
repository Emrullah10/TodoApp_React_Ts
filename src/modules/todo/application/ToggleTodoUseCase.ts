import { UseCase } from '../../../core/usecase/UseCase';
import { ITodoRepository } from '../domain/TodoRepository.interface';

interface Request {
  id: string;
}

export class ToggleTodoUseCase implements UseCase<Request, void> {
  constructor(private readonly repository: ITodoRepository) { }

  async execute(request: Request): Promise<void> {
    const todo = await this.repository.findById(request.id);
    if (!todo) {
      throw new Error('Todo not found');
    }
    todo.toggleCompletion();
    await this.repository.save(todo);
  }
}
