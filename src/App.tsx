import { Navigate, Route, Routes } from 'react-router-dom';
import { allEntries } from './data/content';
import { GuidePage } from './pages/GuidePage';
import { HomePage } from './pages/HomePage';
import { ReferencePage } from './pages/ReferencePage';
import { StepPage } from './pages/StepPage';

function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<HomePage entries={allEntries} />} />
        <Route path="/guide/:entryId" element={<GuidePage />} />
        <Route path="/guide/:entryId/step/:stepIndex" element={<StepPage />} />
        <Route path="/reference/:docId" element={<ReferencePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
