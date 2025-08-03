import './App.css';
import { ToDoList } from './components/ToDoList/ToDoList';
import { TopInfo } from './components/TopInfo/TopInfo';

function App() {
  return (
    <div className="App">
      <TopInfo/>
      <ToDoList/>
    </div>
  );
}

export default App;
