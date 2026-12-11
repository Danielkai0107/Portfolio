// App.js
import React from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import CasePage from "./pages/CasePage";
import MorePage from "./pages/MorePage";
import ToTop from "./components/ToTop";
import { LangProvider } from "./i18n";

// The site reads its content from src/data/site.js.
// Every page has a real address (/work/qport), and a Chinese twin under /zh.
// The host sends unknown paths to index.html (vercel.json, public/_redirects).
const App = () => {
  return (
    <Router>
      <LangProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CasePage />} />
          <Route path="/more/:slug" element={<MorePage />} />
          <Route path="/zh" element={<Home />} />
          <Route path="/zh/work/:slug" element={<CasePage />} />
          <Route path="/zh/more/:slug" element={<MorePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToTop />
      </LangProvider>
    </Router>
  );
};

export default App;
