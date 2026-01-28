import type { FC } from 'react';
import type { ITask} from '../App';
import s from './TaskItem.module.css'


interface TaskItemProps {
  task: ITask;
  index: number;
  onDelete: (index: number) => void;
}

const priorityClassMap: Record<ITask['priority'], string> = {
  'Важно': s['important'],
  'Среднее': s['medium'],
  'Не срочно': s['low'],
};


export const TaskItem: FC<TaskItemProps> = ({ task, index, onDelete }) => {
  return (
    <div className={`${s.item} ${priorityClassMap[task.priority]}`}>
      <span>{task.title}</span>
      <button onClick={() => onDelete(index)}>❌</button>
    </div>
  )
}