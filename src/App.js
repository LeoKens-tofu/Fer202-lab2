import { Header } from './components/Header';
import logo from './logo.svg';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Slider } from './components/Slider';
import { Menu } from './components/Menu';
import { BookTable } from './components/BookTabel';
import './App.css';
function App() {
  return (
    <>
      <Header />
      <Slider />
      <Menu />
      <BookTable />
    </>
  );
}

export default App;
