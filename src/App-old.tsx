import React, { useState, type ChangeEvent } from "react";

interface IUser {
  name: string;
  age: number;
}


const App: React.FC = () => {
  const [ nameInput, setNameInput ] = useState<string>('');
  const [ ageInput, setAgeInput] = useState<number>(0);

  const [ userList, setUserList ] = useState<IUser[]>([]);

  /*
  const handleChangeInputName = (e: ChangeEvent<HTMLInputElement>): void => {
    setNameInput(e.target.value);
  };

  const handleChangeInputAge = (e: ChangeEvent<HTMLInputElement>): void => {
    setAgeInput(Number(e.target.value))
  }
    */
  // Чтобы не пладить много функций можно записать одной (ПРОДВИНУТОЙ)
  const handleGenericChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;

    if(name === 'username'){
      setNameInput(value);
    }else if (name === 'age'){
      setAgeInput(Number(value));
    }
  }

  const addUser = (): void => {
    if(nameInput.trim() !== ''){
      const newUser: IUser = {
        name: nameInput,
        age: ageInput
      };

      setUserList([...userList, newUser]);

      setNameInput('');
      setAgeInput(0);
    }
  };

  return (
    <div style={{ padding: "20px", border: '2px solid blue', marginTop: '15px'}}>
      <input 
      type="text"
      name="username"
      placeholder="Введите имя..."
      value={nameInput}
      onChange={handleGenericChange}
      />
      <input 
      type="text"
      name="age"
      placeholder="Возраст..."
      value={ageInput}
      onChange={handleGenericChange}
      />

      <button onClick={addUser}>Добавить пользователя</button>
      <div style={{marginTop: '20px'}}>
        <h3>Список сохраненных данных</h3>
        {userList.length === 0 ? (
          <p>Список пуст</p>
        ) : (
          <ul>
            {userList.map((user, index) => (
              <li key={index}>
                {user.name} - {user.age} лет.
              </li>
            ))}
          </ul>
        )}
      </div>
      <button onClick={() => setUserList([])}>Очистить список</button>
    </div>
  )
}
export default App;


