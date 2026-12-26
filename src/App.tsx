import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { SessionProvider } from "./contexts/SessionContext";
import Navigation from "./components/Navigation";
import ChatWidget from "./components/ChatWidget";
import ContourTrail from "./components/ContourTrail";
import Index from "./pages/Index";
import Project from "./pages/Project";
import Fun from "./pages/Fun";

// The chat widget lives on the home page only ("/" and "/index").
const HomeChat = () => {
  const { pathname } = useLocation();
  return pathname === "/" || pathname === "/index" ? <ChatWidget /> : null;
};

const App = () => (
  <SessionProvider>
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/index" element={<Index />} />
        {/* Old links from earlier versions of the site. */}
        <Route path="/work" element={<Navigate to="/" replace />} />
        <Route path="/vault" element={<Navigate to="/second-skin" replace />} />
        <Route path="/voiceiq" element={<Navigate to="/" replace />} />
        <Route path="/fun" element={<Fun />} />
        {/* Every project page; unknown slugs fall through to NotFound. */}
        <Route path="/:slug" element={<Project />} />
      </Routes>
      <HomeChat />
      <ContourTrail />
    </BrowserRouter>
  </SessionProvider>
);

export default App;
