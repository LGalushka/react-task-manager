import type { FC } from 'react';
import type { Priority } from '../App';
import s from './TaskForm.module.css'
import type React from 'react';

interface TaskFormProps {
  taskInput: string;
  selectInput: Priority;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onAddTask: () => void;
}

export const TaskForm: FC<TaskFormProps> = ({
  taskInput,
  selectInput,
  onInputChange,
  onSelectChange,
  onAddTask,
}) => {
  return (
    <div className={s.formCard}>
      <input
      className={s.inputField}
      type='text'
      placeholder='Что нужно сделать?'
      value={taskInput}
      onChange={onInputChange}
      />
      <select 
      className={s.selectField}
      value={selectInput}
      onChange={onSelectChange}
      >
        <option value="Важно">Важно</option>
        <option value="Среднее">Среднее</option>
        <option value="Не срочно">Не срочно</option>
      </select>
      <button className={s.addButton} onClick={onAddTask}>
      Добавить задачу
      </button>
    </div>
  );
};