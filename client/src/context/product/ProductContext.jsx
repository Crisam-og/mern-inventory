// ProductContext.js
import { createContext, useContext, useState, useCallback } from "react";
import { createProductRequest, getProductRequest, deleteProductRequest, getProductById, updateProductRequest } from "../../api/product.js";
import { getCategoryRequest } from "../../api/category.js";

const ProductContext = createContext();

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProduct must be used within a ProductProvider");
  }
  return context;
};

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);

  const getProducts = useCallback(async () => {
    try {
      setLoading(false);
      setErrors([]);
      const res = await getProductRequest();
      
      // Validar y procesar los datos recibidos
      const processedProducts = res.data.map(product => ({
        ...product,
        // Asegurarse de que la imagen existe y es válida
        image: product.image || '',
        // Asegurarse de que el precio es un número
        price: Number(product.price) || 0,
        // Asegurarse de que la cantidad es un número
        quantity: Number(product.quantity) || 0
      }));
      
      setProducts(processedProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
      setErrors(
        Array.isArray(error.response?.data?.errors)
          ? error.response.data.errors
          : ['Error al cargar los productos']
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshProduct = useCallback(async (productId) => {
    try {
      const res = await getProductRequest(`/${productId}`);
      setProducts(prevProducts =>
        prevProducts.map(p =>
          p._id === productId ? { ...p, ...res.data } : p
        )
      );
    } catch (error) {
      console.error(`Error refreshing product ${productId}:`, error);
    }
  }, []);

  const getCategories = async () => {
    try {
      setLoading(true);
      const res = await getCategoryRequest();
      setCategories(res.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setErrors(Array.isArray(error.response?.data?.errors)
        ? error.response.data.errors
        : ['Error al cargar las categorías']);
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (productData) => {
    try {
      setLoading(true);
      const formData = new FormData();

      // Agregar campos del producto al FormData
      formData.append('name', productData.name);
      formData.append('description', productData.description);
      formData.append('category', productData.category);
      formData.append('price', productData.price);
      formData.append('quantity', productData.quantity);

      // Cambiar 'imagen' por 'image' para coincidir con el backend
      if (productData.image instanceof FileList && productData.image.length > 0) {
        formData.append('image', productData.image[0]);
      }

      // Debug para ver qué se está enviando
      for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
      }

      const res = await createProductRequest(formData);
      setProducts([...products, res.data]);
      return { success: true, data: res.data };
    } catch (error) {
      console.error("Error completo:", error);
      console.error("Response data:", error.response?.data);
      const errorMessage = Array.isArray(error.response?.data?.errors)
        ? error.response.data.errors
        : ['Error al crear el producto'];
      setErrors(errorMessage);
      return { success: false, errors: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const res = await deleteProductRequest(id);
      if(res.status === 200) setProducts(products.filter(product => product._id != id));
    } catch (error) {
      console.log(error)
    }
  };
  const getProduct = async (id) => {
    try {
      const res = await getProductById(id);
      return res.data;
    } catch (error) {
       console.error(error)
    }
  };

  // const updateProduct = async (id, product) => {
  //   try {
  //     // Si 'product.image' es un File, lo enviarás como parte de un FormData
  //     const formData = new FormData();
  //     formData.append('name', product.name);
  //     formData.append('description', product.description);
  //     formData.append('category', product.category);
  //     formData.append('price', product.price);
  //     formData.append('quantity', product.quantity);

  //     if (product.image instanceof File) {
  //       formData.append('image', product.image);
  //     }
  
  //     await updateProductRequest(id, formData);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  const updateProduct = async (id, product) => {
    try {
      const formData = new FormData();
      
      // Agregar todos los campos requeridos
      formData.append('name', product.name);
      formData.append('description', product.description);
      formData.append('category', product.category);
      formData.append('quantity', product.quantity);
      formData.append('price', product.price);
  
      // Manejar la imagen de manera más robusta
      if (product.image instanceof FileList && product.image.length > 0) {
        formData.append('image', product.image[0]);
      }
      for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
      }
  
      const response = await updateProductRequest(id, formData);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar producto:', error);
      throw error;
    }
  };

  useState(() => {
    if (errors.length > 0) {
      const timer = setTimeout(() => {
        setErrors([]);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [errors]);

  return (
    <ProductContext.Provider 
      value={{ 
        products, 
        categories, 
        errors, 
        loading,
        refreshProduct,
        getProducts, 
        getCategories, 
        addProduct,
        updateProduct,
        deleteProduct, 
        getProduct
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}