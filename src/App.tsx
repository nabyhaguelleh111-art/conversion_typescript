
import './App.css';
import deco1 from './assets/deco-1.jpg';
import deco2 from './assets/deco-2.jpg';
import deco3 from './assets/deco-3.jpg';
import Greeting from './components/Greeting';
import Counter from './components/Counter';

function App() {
  return (
    <div className="app">
      {/* Images décoratives */}
      <img className="deco deco-1" src={deco1} alt="" aria-hidden="true" />
      <img className="deco deco-2" src={deco2} alt="" aria-hidden="true" />
      <img className="deco deco-3" src={deco3} alt="" aria-hidden="true" />

      <h1>Conversion React vers TypeScript</h1>

      {/* Affichage du composant Greeting */}
      <Greeting name="Nabiha" />

      {/* Affichage du composant Counter */}
      <Counter />
    </div>
  );
}

export default App;
