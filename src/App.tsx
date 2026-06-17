import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import GlobalNav from './components/GlobalNav';
import AirtablePage from './pages/AirtablePage';
import N8nPage from './pages/N8nPage';

export default function App() {
  return (
    <BrowserRouter>
      <GlobalNav />
      <Routes>
        <Route path="/" element={<AirtablePage />} />
        <Route path="/n8n" element={<N8nPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
