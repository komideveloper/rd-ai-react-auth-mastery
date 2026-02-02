import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage'; // <-- CETTE LIGNE MANQUAIT

import LoginPage from './pages/LoginPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0a0f1a] text-slate-200 selection:bg-blue-500/30">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          {/* Les autres routes (Dashboard, etc.) viendront ici */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;