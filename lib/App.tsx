import './App.css';
import Storie from './Storie/Storie';

function App() {
  return (
    <main className="app-shell">
      <header className="app-hero">
        <p className="app-kicker">Historias interactivas</p>
        <h1>Galería swipe sin librerías externas</h1>
        <p>
          Mobile muestra una historia a la vez estilo stories. En desktop verás
          varias tarjetas al mismo tiempo con una principal en foco, animaciones
          suaves y soporte para teclado.
        </p>
      </header>
      <Storie />
    </main>
  );
}

export default App;
