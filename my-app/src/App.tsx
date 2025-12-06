import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WizardProvider } from './context/WizardContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import WizardPage from './pages/WizardPage';
import MassSaveInfoPage from './pages/MassSaveInfoPage';
import FAQPage from './pages/FAQPage';
import './styles/global.css';

function App() {
  return (
    <Router>
      <WizardProvider>
        <div className="app">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/wizard" element={<WizardPage />} />
              <Route path="/mass-save" element={<MassSaveInfoPage />} />
              <Route path="/faq" element={<FAQPage />} />
            </Routes>
          </main>
        </div>
      </WizardProvider>
    </Router>
  );
}

export default App;
