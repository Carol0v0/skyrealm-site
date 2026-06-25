import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Layout from "./components/Layout";
import About from "./pages/About";
import Admin from "./pages/Admin";
import Apply from "./pages/Apply";
import Games from "./pages/Games";
import Home from "./pages/Home";
import MemberDetail from "./pages/MemberDetail";
import MemberSubmit from "./pages/MemberSubmit";
import Members from "./pages/Members";
import NotFound from "./pages/NotFound";
import Panel from "./pages/Panel";

const App = () => {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/members" element={<Members />} />
          <Route path="/members/:id" element={<MemberDetail />} />
          <Route path="/member-submit" element={<MemberSubmit />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/games" element={<Games />} />
          <Route path="/panel" element={<Panel />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
};

export default App;
