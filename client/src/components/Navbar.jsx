import { useContext, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContextProvider";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuth(); // Obtenemos el estado de autenticación
  
  if (!isAuthenticated) {
    return null;
  }
  // Función para alternar la visibilidad del submenú
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  // Si el usuario no está autenticado, no se renderiza el Sidebar
  
  };

  return (
    <div className="bg-gray-100 text-gray-900 border-b border-gray-300 p-4 flex justify-between items-center dark:border-gray-600 dark:bg-gray-900 dark:text-white">
      

      {/* Contenedor de los botones alineados a la derecha */}
      <div className="flex items-center space-x-4 ml-auto">
        {/* Botón para cambiar el tema */}
        <button className="text-2xl" onClick={toggleTheme}>
          {theme === "light" ? <FaMoon /> : <FaSun />}
        </button>

        {/* Contenedor del botón de perfil y el submenú */}
        <div className="relative pt-2">
          {/* Botón de perfil */}
          <button onClick={toggleMenu} className="text-2xl">
            <img className="w-8 h-8 rounded-full" src="https://flowbite.com/docs/images/people/profile-picture-5.jpg" alt="user photo"></img>
          </button>

          {/* Submenú para mostrar nombre, correo y botón de cerrar sesión */}
          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg dark:bg-gray-800">
              <div className="px-4 py-2 text-sm text-gray-900 dark:text-white">
                <p className="text-sm text-gray-900 dark:text-white"> { user.name } </p>
                <p className="text-sm font-medium text-gray-900 truncate dark:text-gray-300"> { user.email } </p>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700"></div>
              <div className="px-4 py-2">
                <Link to="/login" onClick={()=>{logout()}}>
                <button className="text-sm text-red-600 dark:text-red-400 hover:underline">
                  Cerrar sesión
                </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;