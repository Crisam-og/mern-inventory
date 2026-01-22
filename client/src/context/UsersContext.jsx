import { createContext, useContext, useState, useEffect } from "react";
import { createUserRequest, getUsersRequest } from "../api/users.js";

const UsersContext = createContext();

export const useUser = () => {
  const context = useContext(UsersContext);
  if (!context) {
    throw new Error("useUsers must be used within a UsersProvider");
  }
  return context; // returns the users state and methods  from the context.  For example, users.addUser(user) or users.deleteUser(id)  are available here.  These methods are defined in the UsersProvider.  The UsersProvider is typically used at the root of your app.  It provides a context for the users state and methods to all the other components that need to access or modify this state.  This is a very basic implementation, and a real-world application would likely use more complex techniques to manage state and provide a more robust and efficient context API.  For example, you might use Redux or MobX.  But for a simple app like this, a context API is a good solution.  It's also important to note that the context API is a new feature in React 16.
};
/* eslint-disable react/prop-types */
export function UsersProvider({ children }) {
  const [users, setUser] = useState([]);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errors, setErrors] = useState([]);

  const getUsers = async() => {
    try {
      const res = await getUsersRequest();
  
      // Verifica que res.data sea un array
      if (Array.isArray(res.data)) {
        setUser(res.data); // Asigna el array de usuarios
      } else {
        setUser([]); // Si no es un array, inicializa con un array vacío
      }
    } catch (error) {
      console.error(error);
    }
  };
  const addUser = async (user) => {
    try {
      const res = await createUserRequest(user);
      
      // Asegúrate de que `res.data` contiene el usuario creado
      setUser((prevUsers) => [...prevUsers, res.data]); // Agrega el nuevo usuario al array existente
      setIsAuthenticated(true);
    } catch (error) {
      setErrors(error.response.data);
    }
  };
  useEffect(() => {
    if (errors.length > 0) {
      const timer = setTimeout(() => {
        setErrors([]);
      }, 5000);
      return () => clearTimeout(timer); // cleanup function to clear the timer when component unmounts  // eslint-disable-next-line react-hooks/exhaustive-deps
    }
  }, [errors]);

  return (
    <UsersContext.Provider
      value={{
        users,
        addUser,
        getUsers,
        errors,
        isAuthenticated,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
}
