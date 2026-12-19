import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import KatalogWa from "./pages/KatalogWa";
import TutupShift from "./pages/TutupShift";
import Finance from "./pages/Finance";
import PromptBuilder from "./pages/PromptBuilder";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tools/katalog-wa" element={<KatalogWa />} />
        <Route path="/tools/tutup-shift" element={<TutupShift />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/prompt-builder" element={<PromptBuilder />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
