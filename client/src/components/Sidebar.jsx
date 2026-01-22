import {
  FcHome,
  FcDeployment,
  FcDataConfiguration,
  FcBusinessman,
  FcConferenceCall,
} from "react-icons/fc";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  //const { isAuthenticated } = useAuth(); // Obtenemos el estado de autenticación

  // Si el usuario no está autenticado, no se renderiza el Sidebar
  const { isAuthenticated } = useAuth(); // Obtenemos el estado de autenticación

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="bg-gray-100 text-gray-900 h-screen px-4 fixed w-20 md:w-64 border-r border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white shadow-lg transition-all duration-300 ease-in-out">
      {/* Logo y Admin */}
      <div className="flex items-center justify-center md:justify-start mt-6">
        <img
          src="https://flowbite.com/docs/images/logo.svg"
          alt="Logo"
          className="w-10 h-10 hidden md:block"
        />
        <h1 className="text-2xl font-bold hidden md:block ml-2">Sistema Pos</h1>
      </div>

      <ul className="flex flex-col mt-10 text-lg space-y-2">
        <Link to="/home">
          <li className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-500 transition duration-200 ease-in-out cursor-pointer">
            <FcHome className="text-2xl" />
            <span className="hidden md:inline-block ml-4">Home</span>
          </li>
        </Link>

        <Link to="/users">
          <li className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-500 transition duration-200 ease-in-out cursor-pointer">
            <FcBusinessman className="text-2xl" />
            <span className="hidden md:inline-block ml-4">Usuarios</span>
          </li>
        </Link>

        <li className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-500 transition duration-200 ease-in-out cursor-pointer">
          <FcConferenceCall className="text-2xl" />
          <span className="hidden md:inline-block ml-4">Clientes</span>
        </li>

        <li className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-500 transition duration-200 ease-in-out cursor-pointer">
          <FcDataConfiguration className="text-2xl" />
          <span className="hidden md:inline-block ml-4">Categorías</span>
        </li>

        <Link to="/products">
          <li className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-500 transition duration-200 ease-in-out cursor-pointer">
            <FcDeployment className="text-2xl" />
            <span className="hidden md:inline-block ml-4">Productos</span>
          </li>
        </Link>
      </ul>
    </div>
  );
};

export default Sidebar;
