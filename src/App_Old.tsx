import React, { useState, type ChangeEvent} from "react";
import s from "./App.module.css";

type Priority = "Важно" | "Среднее" | "Не срочно";

interface ITask {
  title: string;
  priority: Priority;
}

const App: React.FC =() => {

  const [taskInput, setTaskInput] = useState<string>('');
  const [selectInput, setSelectInput] = useState<Priority>('Среднее');
  const [taskList, setTaskList] = useState<ITask[]>([]);

  // --- ВЫНЕСЕННЫЕ ОБРАБОТЧИКИ (Handlers) ---

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setTaskInput(e.target.value);
  };

  const handlePriorityChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setSelectInput(e.target.value as Priority);
  };


  // ---- Добавление задачи -----
  const addTask = (): void => {
    if(taskInput.trim() !== ''){
      const newTask: ITask = {
        title: taskInput,
        priority: selectInput
      };
      setTaskList([...taskList, newTask]);
      setTaskInput('');
      setSelectInput('Среднее');
    }
  };

  // --- Удаление задачи ---
  const deleteTask = (indexToDelete: number): void => {
    setTaskList(taskList.filter((_, i) => i !== indexToDelete));
  }

  // --- Очистка всего списка ---
  const clearAll = (): void => {
    setTaskList([]);
  }

  // ---- РЕНДЕРИНГ ----

  return (
    <div className={s.container}>
    <h1 style={{ textAlign: 'center', marginBottom: '20px'}}>Мое первое приложение!!!</h1>    
    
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
      <option value="Важно">🔥 Важно</option>
      <option value="Среднее">⚡ Среднее</option>
      <option value="Не срочно">☁️ Не срочно</option>
    </select>

    <button className={s.addButton} onClick={addTask}>
    Добавить задачу
    </button>
    </div>

    <ul className={s.list}>
      {taskList.map((task, index) => (
        <li key={index} className={s.taskItem}>
          <div>
            <strong style={{ display: 'block', fontSize: '18px'}}>{task.title}</strong>
            <small style={{
              color: task.priority === "Важно" ? "#ef4444" : "#64748b", fontWeight: 'bold'
            }}>
              {task.priority}
            </small>
          </div>
          
          <button className={s.deleteButton} onClick={() => deleteTask(index)}>
            Удалить
          </button>
         
        </li>
      ))}
    </ul>
    {taskList.length > 0 && (
      <button className={s.clearAllButton} onClick={clearAll}>
        Очистить все
      </button>
    )}
    </div>
  )
}

export default App;