import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import SideBar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ThemeContextProvider from "./context/ThemeContextProvider";
import RegisterPage from "./pages/users/RegisterPage";
import LoginPage from "./pages/LoginPage";
import ListUserPage from "./pages/users/ListUserPage";
import ListProductPage from "./pages/products/ListProductPage";
import ProtectedRoute from "./ProtectedRoutes";
import { UsersProvider } from "./context/UsersContext";
import { ProductProvider } from "./context/Product/ProductContext";
import RegisterProductPage from "./pages/products/RegisterProductPage";

// function AppContent() {
//   const location = useLocation();

//   // Si la ruta es '/login', no mostramos el Sidebar y Navbar
//   const isLoginPage = location.pathname === '/login';

//   return (
//     <div className='flex'>
//       {/* Si no estamos en la página de login, mostramos el Sidebar */}
//       {!isLoginPage && <SideBar />}
//       <div className={`grow ${!isLoginPage ? 'ml-16 md:ml-64' : ''} h-full lg:h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-white`}>
//         {/* Si no estamos en la página de login, mostramos el Navbar */}
//         {!isLoginPage && <Navbar />}
//         <Routes>
//           <Route path='/home' element={<HomePage />} />
//           <Route path='/users' element={<ListUserPage />} />
//           <Route path='/add-user' element={<RegisterPage />} />
//           <Route path='/login' element={<LoginPage />} />
//         </Routes>
//       </div>
//     </div>
//   );
// }

function App() {
  return (
    <AuthProvider>
      <ThemeContextProvider>
        <UsersProvider>
          <ProductProvider>
          <BrowserRouter>
            <div className="flex">
              <SideBar />
              <div className="grow ml-16 md:ml-64 h-full bg-gray-100 text-gray-900 dark:border-gray-600 dark:bg-gray-900 dark:text-white">
                <Navbar />
                <Routes>
                  <Route path="/login" element={<LoginPage />} />

                  <Route element={<ProtectedRoute />}>
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/users" element={<ListUserPage />} />
                    <Route path="/add-user" element={<RegisterPage />} />
                    <Route path="/products" element={<ListProductPage />} />
                    <Route path="/add-product" element={<RegisterProductPage />} />
                    <Route path="/update-product/:id" element={<RegisterProductPage />} />
                  </Route>
                </Routes>
              </div>
            </div>
          </BrowserRouter>
          </ProductProvider>
          
        </UsersProvider>
      </ThemeContextProvider>
    </AuthProvider>
  );
}

export default App;
