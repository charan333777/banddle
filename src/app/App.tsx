import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import BundlingPage from './pages/BundlingPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/bundling" element={<BundlingPage />} />
      </Routes>
    </Router>
  );
}
