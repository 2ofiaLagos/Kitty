import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { useEffect } from "react";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Team from "./pages/Team";
import Portfolio from "./pages/Portfolio";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import { AuthProvider } from "./auth/AuthProvider";
import "./index.css";

function App() {

  useEffect(() => {
    let cursor = document.querySelector(".custom-cursor");
    if (!cursor) {
      cursor = document.createElement("div");
      cursor.classList.add("custom-cursor");
      document.body.appendChild(cursor);
    }

    document.body.style.cursor = "none";

    const moveCursor = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    document.addEventListener("mousemove", moveCursor);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter basename="/Proyecto-Final-U3">
        <Routes>

          {/* LOGIN SIN NAVBAR */}
          <Route path="/login" element={<Login />} />

          {/* TODAS LAS DEMÁS RUTAS TIENEN NAVBAR */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/nosotras" element={<Team />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/habilidades" element={<Skills />} />
            <Route path="/contacto" element={<Contact />} />

            {/* DASHBOARD AQUÍ */}
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
