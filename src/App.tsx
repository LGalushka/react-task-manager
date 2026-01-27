import React, { useEffect, useMemo, useState, type ChangeEvent } from "react";
import Tippy from "@tippyjs/react";
import 'tippy.js/dist/tippy.css';

import s from "./App.module.css";

type Priority = "Важно" | "Среднее" | "Не срочно";

interface ITask {
  title: string;
  priority: Priority;
}

const App: React.FC =() => {

  const [taskInput, setTaskInput] = useState<string>('');
  const [selectInput, setSelectInput] = useState<Priority>('Среднее');
  const [taskList, setTaskList] = useState<ITask[]>(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : []
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(taskList));
  }, [taskList])

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setTaskInput(e.target.value);
  };

  const handlePriorityChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setSelectInput(e.target.value as Priority);
  };

  const addTask = (): void => {
    if(taskInput.trim() === ''){
      alert('Название задачи не может быть пустым!');
      return;
    }
      const newTask: ITask = {
        title: taskInput,
        priority: selectInput
      };
      setTaskList([...taskList, newTask]);
      setTaskInput('');
      setSelectInput('Среднее');          
  };


  const deleteTask = (indexToDelete: number): void => {
    setTaskList(taskList.filter((_, i) => i !== indexToDelete));
  };


  const clearAll = (): void => {
    setTaskList([]);
  };

  //Аналитика списка (useMemo + reduce)
  const stats = useMemo(() => {
    return taskList.reduce(
      (acc, task) => {
        acc.total++;
        if(task.priority === "Важно") acc.important++;
        return acc;
      },
      {total: 0, important: 0}
    );
  }, [taskList])

  //Сортировка (Sort)
  const sortedTask = [...taskList].sort((a, b) => {
    const priorityOrder: Record<string, number> = { 'Важно': 1, 'Среднее': 2, 'Не срочно': 3};
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <div className={s.container}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px'}}>Мой список дел!</h1>
      <div className={s.formCard}>
      <input
      className={s.inputField}
      type="text"
      placeholder="Что нужно сделать?"
      value={taskInput}
      onChange={handleInputChange}      
      />

      <select
      className={s.selectField}
      value={selectInput}
      onChange={handlePriorityChange}
      >
        <option value="Важно">Важно</option>
        <option value="Среднее">Среднее</option>
        <option value="Не срочно">Не срочно</option>
      </select>

      <button className={s.addButton} onClick={addTask}>
        Добавить задачу
      </button>
      </div>

      <ul className={s.list}>
        {sortedTask.map((task, index) => (
          <li key={index} className={s.taskItem}>
            <div>
              <strong style={{ display: 'block', fontSize: '18px'}}>{task.title}</strong>
              <small style={{
                color: task.priority === 'Важно' ? '#ef4444' : '#64748b', fontWeight: 'bold'
              }}>{task.priority}</small>
            </div>
            <Tippy content="Это уладит задачу навсегда">
            <button className={s.deleteButton} 
            onClick={() => deleteTask(index)}            
            >Удалить</button>
            </Tippy>
          </li>
        ))}
      </ul>
      <div className={s.stats}>
        <span>Всего задач: {stats.total}</span>
        <span>🔥 Важных: {stats.important}</span>
      </div>
      <button className={s.clearAllButton} onClick={clearAll}>Очистить все</button>
    </div>
  )
}

export default App;