import Header from './components/Header';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Footer from './components/Footer';
// Імпортуємо файл стилів
import './App.css';

function App() {
  return (
    // Головний контейнер, що імітує аркуш А4
    <div className="resume-container">
      
      {/* Верхня частина (Ім'я та Мета) */}
      <Header />

      {/* Контейнер для двох колонок */}
      <div className="two-column-layout">
        
        {/* ЛІВА КОЛОНКА (Sidebar) */}
        <aside className="sidebar">
          <Skills />
          <Education /> {/* В макеті Освіта зліва */}
          <Footer />    {/* Контакти теж зліва внизу */}
        </aside>

        {/* ПРАВА КОЛОНКА (Main Content) */}
        <main className="main-content">
          <Experience />
        </main>

      </div>
    </div>
  );
}

export default App;
