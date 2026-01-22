import { useForm } from "react-hook-form";
import { useUser } from "../../context/UsersContext";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserCircle,
} from "react-icons/fa"; // Importamos iconos

function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { addUser, errors: registerErrors } = useUser();
  const [showPassword, setShowPassword] = useState(false); // Estado para controlar la visibilidad de la contraseña

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = handleSubmit((data) => {
    addUser(data);
  });

  return (
    <>
      {/* Título del formulario */}
      

      {/* Formulario */}
      <div className="mt-8 mx-5">
        <div className="min-w-full p-6 bg-white border border-gray-200 rounded-lg shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <h5 className="mb-4 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
            Registro de Usuarios
          </h5>
          {/* Mostrar errores de registro */}
          {registerErrors.length > 0 && (
            <div className="bg-red-500 text-white p-4 rounded-lg mb-4">
              {registerErrors.map((error, i) => (
                <p key={i}>{error}</p>
              ))}
            </div>
          )}

          {/* Formulario de registro */}
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Nombre */}
              <div className="relative">
                <FaUser className="absolute left-3 top-4 text-gray-500" />
                <input
                  type="text"
                  {...register("name", { required: true })}
                  className="block w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-700 dark:text-white transition duration-150 ease-in-out"
                  placeholder="Nombre"
                />
                {errors.name && (
                  <p className="text-red-500 mt-1">El nombre es requerido</p>
                )}
              </div>

              {/* Apellidos */}
              <div className="relative">
                <FaUserCircle className="absolute left-3 top-4 text-gray-500" />
                <input
                  type="text"
                  {...register("lastname", { required: true })}
                  className="block w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-700 dark:text-white  transition duration-150 ease-in-out"
                  placeholder="Apellidos"
                />
                {errors.lastname && (
                  <p className="text-red-500 mt-1">
                    Los apellidos son requeridos
                  </p>
                )}
              </div>
            </div>

            {/* Username */}
            <div className="relative">
              <FaUser className="absolute left-3 top-4 text-gray-500" />
              <input
                type="text"
                {...register("username", { required: true })}
                className="block w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-700 dark:text-white transition duration-150 ease-in-out"
                placeholder="Nombre de Usuario"
              />
              {errors.username && (
                <p className="text-red-500 mt-1">
                  El nombre de usuario es requerido
                </p>
              )}
            </div>

            {/* Email */}
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-4 text-gray-500" />
              <input
                type="email"
                {...register("email", { required: true })}
                className="block w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-700 dark:text-white  transition duration-150 ease-in-out"
                placeholder="Correo Electrónico"
              />
              {errors.email && (
                <p className="text-red-500 mt-1">
                  El correo electrónico es requerido
                </p>
              )}
            </div>

            {/* Contraseña */}
            <div className="relative">
              <FaLock className="absolute left-3 top-4 text-gray-500" />
              <input
                type={showPassword ? "text" : "password"} // Alternar entre "password" y "text"
                {...register("password", { required: true })}
                className="block w-full pl-10 pr-10 py-3 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-700 dark:text-white transition duration-150 ease-in-out"
                placeholder="Contraseña"
              />
              {/* Icono de ojo para mostrar/ocultar la contraseña */}
              <div
                className="absolute right-3 top-4 text-gray-500 cursor-pointer"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </div>
              {errors.password && (
                <p className="text-red-500 mt-1">La contraseña es requerida</p>
              )}
            </div>

            {/* Botones */}
            <div className="flex justify-end space-x-4">
              {/* Botón de cancelar */}
              <button
                type="submit"
                className='text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2 float-right"'
              >
                Registrar
              </button>

              <Link to="/users">
                <button
                  type="submit"
                  className='text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2 float-right"'
                >
                  Cancelar
                </button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default RegisterPage;
