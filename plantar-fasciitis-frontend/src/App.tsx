import "./App.css";
import { Routes, Route } from "react-router-dom";
import HomePage from "./main/pages/HomePage";
import UploadPage from "./main/pages/UploadPage";
import AboutPage from "./main/pages/AboutPage";
import TutorialPage from "./main/pages/TutorialPage";
import TreatmentPage from "./main/pages/Treatment";
import ResultsPage from "./main/pages/ResultsPage";
import BasicLayout from "./main/layouts/BasicLayout";

function App() {
  return (
    <BasicLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/tutorial" element={<TutorialPage />} />
        <Route path="/treatment" element={<TreatmentPage />} />
        <Route path="/results" element={<ResultsPage />} />
      </Routes>
    </BasicLayout>
  );
}

export default App;
