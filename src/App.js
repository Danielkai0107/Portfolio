// App.js
import React from "react";
import { HashRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import CasePage from "./pages/CasePage";
import MorePage from "./pages/MorePage";
import ToTop from "./components/ToTop";
import { LangProvider } from "./i18n";

// The site reads its content from src/data/site.js.
// HashRouter keeps case links working on any static host.
const App = () => {
  return (
    <LangProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<CasePage />} />
        <Route path="/more/:slug" element={<MorePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToTop />
    </Router>
    </LangProvider>
  );
};

export default App;
