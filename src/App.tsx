import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { I18nProvider } from './i18n/I18nContext';
import { Home } from './pages/Home';
import { ToolDetail } from './pages/ToolDetail';
import { InsightDetail } from './pages/InsightDetail';

export default function App() {
  return (
    <I18nProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tools/:slug" element={<ToolDetail />} />
          <Route path="/insights/:slug" element={<InsightDetail />} />
        </Routes>
      </Router>
    </I18nProvider>
  );
}
