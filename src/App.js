import './App.css';
import { useState } from 'react';
import { ThemeContext } from './task1_Context/context/ThemeContext.js';
import { UserContext } from './task1_Context/context/UserContext.js';
import User from './task1_Context/components/User';
import Theme from './task1_Context/components/Theme';
import withLoadingIndicator from './task2_HOC/withLoadingIndicator.js';
import Loaded from './task2_HOC/LoadingIndicator.js';
import store from './task3_Reduce_counter/Store.js'
import Counter from './task3_Reduce_counter/Counter.js';
import { Provider } from 'react-redux'

function App() {
//          TASK1
// значение Темы по умолчинию  
//   const [theme, setTheme] = useState(
//     {
//       background: 'black', 
//       color: 'white'
//     });
// // Значение Имя пользователя по умолчанию
//   const [username, setUserName] = useState('Гость');
//   // буфер для поля ввода
//   const [input, setInput] = useState('');

//   const getUserName = (ev) => {
//     const name = ev.target.value.trim() ? ev.target.value : '';
//     setInput(name);
//   };

//   function changeUserName() {
//     if (input === '') {
//       return
//     }
//     setUserName(input);
//   };

//   function changeTheme() {
//     if (theme.color === "white") {
//       setTheme(
//         {
//           background: 'white', 
//           color: 'black'
//         })
//     } else {
//       setTheme({
//         background: 'black', 
//         color: 'white'
//       })
//     }
//   }

//          TASK2
// Оборачиваем компонет Loaded в HOC (withLoadingIndicator)
  // const NewLoading = withLoadingIndicator(Loaded);
  return (
    <div className="App">
      {/* TASK1 */}

      {/* <UserContext.Provider value={username}>
          <div>
            <User />
            <input type='text' onChange={getUserName}></input>
            <button onClick={changeUserName}>Сохранить</button>
          </div>
      </UserContext.Provider>
      <ThemeContext.Provider value={theme}>
          <div>
            <Theme />
            <button onClick={changeTheme}>поменять тему</button>
          </div>
      </ThemeContext.Provider> */}

      {/* TASK2 */}
        {/* <NewLoading message='Ждем загрузку'/> */}

      {/* TASK3 */}
      <Provider store={store}>
        <Counter />
      </Provider>
    </div>
  );
}

export default App;
