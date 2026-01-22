import { useForm } from "react-hook-form"
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function LoginPage() {

  const { 
    register, 
    handleSubmit, 
    formState: { errors },
  } = useForm();

  const { signin, isAuthenticated, errors: signinErrors } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const navigate = useNavigate();

  useEffect(() => {
    if(isAuthenticated) navigate("/home")
    }, [isAuthenticated]);

  const onSubmit = handleSubmit((data) => {
    signin(data);
  });
  return (
    <section className="bg-gray-50 dark:bg-gray-900">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <a href="#" className="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white">   
            Ferreteria Olivares
        </a>
        <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                  Inicio de Sesión
              </h1>
              {
                signinErrors.map((error, i) => (
                    <div className="bg-red-500 my-2" key={i}>
                        { error }
                    </div>
                ))   
            }
              <form onSubmit={onSubmit} className="max-w-md mx-auto mt-8">
                
                
                <div className="relative z-0 w-full mb-5 group">   
                    <input type="text" {...register("username", { required: true })}  
                    className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md"
                    placeholder="UserName"
                    />
                    {
                        errors.username && (
                            <p className="text-red-500">Username es requerido</p>
                        )
                    }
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
                <div className="pt-5">
                <button type="submit" className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'>
                    Ingresar
                </button>
                </div>
        </form>
          </div>
        </div>
      </div>
    </section>
    
  )
}

export default LoginPage