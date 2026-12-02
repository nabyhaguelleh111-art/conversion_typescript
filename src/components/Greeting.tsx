
import type { FC } from 'react';

// Étape 1 : Définir les propriétés du composant
interface GreetingProps {
  name: string; // name doit obligatoirement être une chaîne de caractères
}

// Étape 2 : Créer le composant Greeting
const Greeting: FC<GreetingProps> = ({ name }) => {

  // Étape 3 : Afficher le message de bienvenue
  return (
    <div className="greeting">
      Bonjour, {name} !
    </div>
  );
};

// Étape 4 : Exporter le composant
export default Greeting;
