import { AnimatePresence } from "framer-motion";
import { Navigate, Route, Routes, useLocation } from "react-router";

import HomePage from "./pages/HomePage";
import QuestionPage from "./pages/QuestionPage";
import SuccessPage from "./pages/SuccessPage";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/question" element={<QuestionPage />} />
        <Route path="/success" element={<SuccessPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return <AnimatedRoutes />;
}