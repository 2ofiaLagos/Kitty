// src/components/Layout.jsx
import { useState } from "react";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth(); // ⬅️ CONECTADO A FIREBASE AUTH

  const navigation = [
    { name: "Inicio", href: "/" },
    { name: "Nosotras", href: "/nosotras" },
    { name: "Portafolio", href: "/portfolio" },
    { name: "Habilidades", href: "/habilidades" },
    { name: "Contacto", href: "/contacto" },
    { name: "Dashboard", href: "/dashboard" },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-pink-50 transition-colors duration-500">

      {/* NAVBAR */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">

            {/* LOGO */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-rose-400 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">🐾</span>
                </div>
                <span className="font-bold text-xl text-pink-600">
                  Kitty Code
                </span>
              </Link>
            </div>

            {/* MENÚ DESKTOP */}
            <div className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 text-sm font-medium ${
                    isActive(item.href)
                      ? "text-pink-500 border-b-2 border-pink-400"
                      : "text-gray-600 hover:text-pink-500"
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              {/* 🔐 BOTÓN DINÁMICO */}
              {user ? (
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cerrar sesión
                </button>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600"
                >
                  Iniciar sesión
                </Link>
              )}
            </div>

            {/* BOTÓN MOBILE */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-pink-500"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* MENÚ MOBILE */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm ${
                    isActive(item.href)
                      ? "text-pink-500 bg-pink-50"
                      : "text-gray-600 hover:text-pink-500 hover:bg-gray-50"
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              {/* 🔐 MOBILE */}
              {user ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block px-3 py-2 text-center bg-gray-300 text-gray-700 rounded-md"
                >
                  Cerrar sesión
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-center bg-pink-500 text-white rounded-md"
                >
                  Iniciar sesión
                </Link>
              )}
            </div>
          )}
        </nav>
      </header>

      {/* CONTENIDO */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-pink-500 text-white py-10 mt-12 text-center">
        <p className="text-pink-50 text-sm">
          © 2025 Kitty Code 🐾 | Todos los derechos reservados.
        </p>
      </footer>

    </div>
  );
};

export default Layout;
