import { useEffect, useContext } from "react";
import { useUser } from "../../context/UsersContext";
import { ThemeContext } from "../../context/ThemeContextProvider"; // Importa tu contexto de tema
import MUIDataTable from "mui-datatables";
import { ThemeProvider } from "@mui/material/styles";
import { FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { FcPlus } from "react-icons/fc";
import { Link } from "react-router-dom";

const ListUserPage = () => {
  const { getUsers, users } = useUser();
  const { getMuiTheme, options } = useContext(ThemeContext);

  console.log(users);
  useEffect(() => {
    getUsers();
  }, []);

  // Definir columnas de la tabla
  const columns = [
    {
      name: "name",
      label: "Nombre",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "lastname",
      label: "Apellidos",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "username",
      label: "User",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "email",
      label: "Correo",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "status",
      label: "Status",
      options: {
        filter: true,
        sort: true,
        customBodyRender: (value) => {
          return (
            <p
              className={`capitalize px-3 py-1 inline-block rounded-full ${
                value == true ? "bg-green-500" : "bg-red-500"
              }`}
            >
              {value} Activo
            </p>
          );
        },
      },
    },
    {
      name: "actions",
      label: "Actions",
      options: {
        filter: false,
        sort: false,
        customBodyRender: () => {
          return (
            <>
              <a
                href="#"
                className="inline-block mr-3 font-medium  text-yellow-600 dark:text-yellow-500 hover:underline"
              >
                <FaEdit />
              </a>
              <a
                href="#"
                className="inline-block font-medium text-red-600 dark:text-red-500 hover:underline"
              >
                <FaRegTrashAlt />
              </a>
            </>
          );
        },
      },
    },
  ];

  // Opciones de la tabla

  return (
    <>
      <div className="mt-4 mr-5 ml-5">
        <a className="block min-w-full p-4 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 dark:border-gray-900 dark:bg-gray-900 dark:text-white">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Lista de Usuarios
            <Link
              to="/add-user"
              className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2 float-right"
            >
              Nuevo Registro <FcPlus className="inline-block text-lg" />
            </Link>
          </h5>
        </a>
      </div>

      <div className="mt-2 mr-5 ml-5">
        <div className="block min-w-full p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 dark:bg-gray-900 dark:border-gray-700">
          <ThemeProvider theme={getMuiTheme()}>
            <MUIDataTable
              data={users} // Datos que provienen del contexto
              columns={columns} // Columnas que definimos arriba
              options={options} // Opciones adicionales para la tabla
            />
          </ThemeProvider>
        </div>
      </div>
    </>
  );
};

export default ListUserPage;
