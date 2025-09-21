// src/App.jsx
import { useState, useRef, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import BrandingDashboard from "./components/Branding/BrandingDashboard.jsx";
// Import your forms
import BrandingForm from "./components/Branding/BrandingForm.jsx";
import JobCardForm from "./components/JobCard/JobCardForm.jsx";
import CleaningForm from "./components/Cleaning/cleaningForm.jsx";
import AddTrainForm from "./components/AddTrainForm.jsx";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formDropdownOpen, setFormDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setFormDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <Router>
      <div>
        {/* Navbar */}
        <header className="fixed inset-x-0 top-0 z-50 bg-gray-900 shadow-md">
          <nav
            aria-label="Global"
            className="flex items-center justify-between p-6 lg:px-8"
          >
            {/* Logo */}
            <div className="flex lg:flex-1">
              <Link to="/" className="-m-1.5 p-1.5">
                <h1 className="text-white font-bold text-lg">KMRL</h1>
              </Link>
            </div>

            {/* Desktop Links */}
            <div className="hidden lg:flex lg:gap-x-12 relative">
              <Link
                to="/"
                className="text-sm font-semibold text-white hover:text-indigo-400"
              >
                Dashboard
              </Link>
              <Link
                to="/contracts"
                className="text-sm font-semibold text-white hover:text-indigo-400"
              >
                Branding
              </Link>
              <Link
                to="/usage"
                className="text-sm font-semibold text-white hover:text-indigo-400"
              >
                Add Train
              </Link>

              {/* Forms Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setFormDropdownOpen(!formDropdownOpen)}
                  className="text-sm font-semibold text-white hover:text-indigo-400 focus:outline-none"
                >
                  Forms ▾
                </button>
                {formDropdownOpen && (
                  <div className="absolute mt-2 w-48 bg-white rounded-md shadow-lg">
                    <Link
                      to="/forms/branding"
                      onClick={() => setFormDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Branding Form
                    </Link>
                    <Link
                      to="/forms/jobcard"
                      onClick={() => setFormDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Job Card Form
                    </Link>
                    <Link
                      to="/forms/cleaning"
                      onClick={() => setFormDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Cleaning Form
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Login */}
            <div className="hidden lg:flex lg:flex-1 lg:justify-end">
              <a
                href="#"
                className="text-sm font-semibold text-white hover:text-indigo-400"
              >
                Log in →
              </a>
            </div>
          </nav>
        </header>

        {/* Main Content with Padding */}
        <main className="pt-24 p-6">
          <Routes>
            <Route
              path="/"
              element={<h2 className="text-2xl">Dashboard Page</h2>}
            />
            <Route path="/contracts" element={<BrandingDashboard />} />

            {/* Show AddTrainForm when "Add Train" is clicked */}
            <Route path="/usage" element={<AddTrainForm />} />

            {/* Forms Routes */}
            <Route path="/forms/branding" element={<BrandingForm />} />
            <Route path="/forms/jobcard" element={<JobCardForm />} />
            <Route path="/forms/cleaning" element={<CleaningForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
