
import { Component } from 'react';

// Étape 1 : Définir le type de l'état du compteur
interface CounterState {
  count: number; // Le compteur doit être un nombre
}

// Étape 2 : Créer la classe Counter
class Counter extends Component<{}, CounterState> {

  // Étape 3 : Initialiser l'état
  state: CounterState = {
    count: 0
  };

  // Étape 4 : Créer la méthode pour augmenter le compteur
  increment = (): void => {
    this.setState((prev) => ({
      count: prev.count + 1
    }));
  };

  // Étape 5 : Afficher le compteur
  render() {
    return (
      <div className="counter-card">
        <p className="count">{this.state.count}</p>

        <button className="button" onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

// Étape 6 : Exporter le composant
export default Counter;
