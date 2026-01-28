import type { FC } from 'react';
import type { ITask} from '../App';
import s from './TaskItem.module.css'


interface TaskItemProps {
  task: ITask;
  index: number;
  onDelete: (index: number) => void;
}

const priorityClassMap: Record<ITask['priority'], string> = {
  'Важно': s.important,
  'Среднее': s.medium,
  'Не срочно': s.low,
};


export const TaskItem: FC<TaskItemProps> = ({ task, index, onDelete }) => {
  return (
    <li className={s.taskItem}>
      <div className={s.content}>
        <strong className={s.title}>{task.title}</strong>
        <small className={priorityClassMap[task.priority]}>
            {task.priority}
        </small>
      </div>
      <button
      className={s.deleteButton}
      onClick={() => onDelete(index)}
      >
        Удалить
      </button>
    </li>
  );
};