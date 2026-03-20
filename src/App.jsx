import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import "./App.css";
import About from "./About";
import Contact from "./Contact";
import OurShop from "./OurShop";

function App() {
  return (
    <Router>
      <nav>
         <Link to="/ourshop" className="logo">
          OurShop
        </Link>
        <Link to="/" className="link">
          Shop
        </Link>
        <Link to="/about" className="link">
          About
        </Link>
        <Link to="/contact" className="link">
          Contact
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
         <Route path="/ourshop" element={<OurShop />} />
      </Routes>
    </Router>
  );
}

export default App;
