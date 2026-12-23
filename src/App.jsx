import { useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import NuevaCita from './pages/NuevaCita';

function App() {
  const [view, setView] = useState('home');

  return (
    <div className="app">
      <Header />
      {view === 'nueva-cita' ? (
        <NuevaCita onBack={() => setView('home')} />
      ) : (
        <Home onNavigate={setView} />
      )}
      <Footer />
    </div>
  );
}

export default App;
