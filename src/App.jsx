import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import BranchInformation from "./pages/BranchInformation";
import Officers from "./pages/Officers";
import PastGrandKnights from "./pages/PastGrandKnights";
import Newsletter from "./pages/Newsletter";
import Bulletin from "./pages/Bulletin";
import Events from "./pages/Events";
import Benefits from "./pages/Benefits";
import JoinUs from "./pages/JoinUs";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import Login from "./pages/Login"; // ✅ ADDED LOGIN IMPORT

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* MAIN PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/branch-information" element={<BranchInformation />} />
        <Route path="/officers" element={<Officers />} />
        <Route path="/past-grand-knights" element={<PastGrandKnights />} />
        <Route path="/newsletter" element={<Newsletter />} />
        <Route path="/bulletin" element={<Bulletin />} />
        <Route path="/events" element={<Events />} />
        <Route path="/benefits" element={<Benefits />} />
        <Route path="/join-us" element={<JoinUs />} />
        <Route path="/contact" element={<Contact />} />

        {/* AUTH PAGE */}
        <Route path="/login" element={<Login />} /> {/* ✅ ADDED LOGIN ROUTE */}

        {/* ADMIN DASHBOARD */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;