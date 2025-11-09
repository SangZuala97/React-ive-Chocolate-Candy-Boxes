import './App.css';
import Header from './Header';
import ChocoList from './ChocoList.js';

function App() {
  const headingTitle = "Chocolate Boxes";
  return (
    <div className="App">
    <Header headingText= {headingTitle}/>
    <ChocoList />
    </div>
  );
}

export default App;
