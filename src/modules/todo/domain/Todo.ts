import { v4 as uuidv4 } from 'uuid';

export interface TodoProps {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: Date;
}

export class Todo {
  public readonly id: string;
  public title: string;
  public isCompleted: boolean;
  public readonly createdAt: Date;

  private constructor(props: TodoProps) {
    this.id = props.id;
    this.title = props.title;
    this.isCompleted = props.isCompleted;
    this.createdAt = props.createdAt;
  }

  public static create(props: { title: string }): Todo {
    if (!props.title || props.title.trim().length === 0) {
      throw new Error('Title cannot be empty');
    }

    return new Todo({
      id: uuidv4(),
      title: props.title,
      isCompleted: false,
      createdAt: new Date(),
    });
  }

  public static restore(props: TodoProps): Todo {
    return new Todo(props);
  }

  public toggleCompletion(): void {
    this.isCompleted = !this.isCompleted;
  }
}
