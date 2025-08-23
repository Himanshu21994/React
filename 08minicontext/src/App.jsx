import './App.css';
import UserContextProvider from './context/UserContextProvider.jsx';
import Login from './components/login';
import Profile from './components/profile';

function App() {
  return (
    <UserContextProvider>
      <h1>React Context</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  );
}

export default App;
