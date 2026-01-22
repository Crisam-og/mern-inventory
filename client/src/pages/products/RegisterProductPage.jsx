import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useProduct } from "../../context/product/ProductContext";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaBoxOpen, FaBoxes, FaReadme } from "react-icons/fa";

function RegisterProductPage() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
  } = useForm();
  const {
    addProduct,
    updateProduct,
    getProduct,
    categories,
    getCategories,
    errors: registerErrors,
    loading,
  } = useProduct();

  // Estado local para controlar la cantidad
  const [previewImage, setPreviewImage] = useState(null);
  const [quantity, setQuantity] = useState();
  const [price, setPrice] = useState();
  const navigate = useNavigate();
  const params = useParams();
  const imageFile = watch("image");

  useEffect(() => {
    async function loadProduct() {
      if (params.id) {
        const product = await getProduct(params.id);
        console.log(product);
        
        // Setear los valores del formulario
        setValue("name", product.name);
        setValue("description", product.description);
        setValue("category", product.category);
        setValue("quantity", product.quantity);
        setValue("price", product.price);

        // Manejar la imagen de manera segura
        if (product.image) {
          // Si la imagen es una URL completa o una ruta relativa
          if (typeof product.image === 'string') {
            setPreviewImage(product.image);
          } else if (product.image instanceof File) {
            // Si la imagen es un objeto File
            const reader = new FileReader();
            reader.onloadend = () => {
              setPreviewImage(reader.result);
            };
            reader.readAsDataURL(product.image);
          }
        }
      }
    }
    loadProduct();
  }, []);

  //console.log(categories);

 

  useEffect(() => {
    getCategories(); // Cargar categorías cuando el componente se monte
  }, []);

  useEffect(() => {
    if (imageFile && imageFile[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(imageFile[0]);
    }
  }, [imageFile]);

  // Función para manejar el cambio de cantidad
  const handleQuantityChange = (newQuantity) => {
    // Evitar que el valor sea menor a 0
    if (newQuantity === "" || newQuantity >= 0) {
      setQuantity(newQuantity);
    }
  };
  // Controla el cambio de precio
  const handlePriceChange = (newPrice) => {
    if (newPrice === "" || newPrice >= 0) {
      setPrice(newPrice);
    }
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validar el tipo de archivo
      const validTypes = ["image/jpeg", "image/png", "image/gif"];
      if (!validTypes.includes(file.type)) {
        alert("Por favor, seleccione una imagen válida (JPEG, PNG o GIF)");
        e.target.value = "";
        return;
      }

      // Validar el tamaño del archivo (10MB máximo)
      if (file.size > 10 * 1024 * 1024) {
        alert("La imagen es demasiado grande. El tamaño máximo es 10MB");
        e.target.value = "";
        return;
      }

      // Crear preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = handleSubmit((data) => {
    if(params.id){
      updateProduct(params.id, data);
    }else{
      addProduct(data);
    
    }
    navigate("/products");
  
  });
  return (
    <>
      <div className="mt-8 mx-5">
        <div className="min-w-full p-6 bg-white border border-gray-200 rounded-lg shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <h5 className="mb-4 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
            Registro de Productos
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
                <FaBoxOpen className="absolute left-3 top-4 text-gray-500" />
                <input
                  type="text"
                  {...register("name", { required: true })}
                  className="block w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-700 dark:text-white transition duration-150 ease-in-out"
                  placeholder="Nombre del producto"
                />
                {errors.name && (
                  <p className="text-red-500 mt-1">
                    El nombre del producto es requerido
                  </p>
                )}
              </div>

              {/* Category */}
              <div className="relative">
                <FaBoxes className="absolute left-3 top-4 text-gray-500" />
                <select
                  className="block w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-700 dark:text-white transition duration-150 ease-in-out"
                  name="category"
                  {...register("category", { required: true })}
                  // Añade onChange y value según necesites para tu formulario
                >
                  <option value="">Selecciona una categoría</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Username */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <FaReadme className="absolute left-3 top-6 text-gray-500" />
                <textarea
                  type="text"
                  {...register("description", { required: true })}
                  className="block w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-700 dark:text-white transition duration-150 ease-in-out"
                  placeholder="Ingrese una descripción"
                />
                {errors.description && (
                  <p className="text-red-500 mt-1">
                    La descripción es requerida
                  </p>
                )}
              </div>

              <div className="relative flex items-center">
                {/* Stock */}
                <label className="block m-3 text-sm font-medium leading-6 text-gray-900 dark:text-white">
                  Stock:
                </label>

                <button
                  type="button"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="px-2 py-2 bg-gray-400 dark:bg-gray-600 text-gray-700 dark:text-white rounded-l-lg hover:bg-gray-500 dark:hover:bg-gray-700"
                >
                  -
                </button>

                <input
                  {...register("quantity", { required: true })}
                  value={quantity === 0 ? "" : quantity}
                  onChange={(e) =>
                    handleQuantityChange(parseInt(e.target.value) || 0)
                  }
                  className="block w-20 text-center py-2 bg-gray-100 border-t border-b border-gray-300 dark:bg-gray-900 dark:border-gray-700 dark:text-white transition duration-150 ease-in-out"
                  placeholder="Cantidad"
                />

                <button
                  type="button"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="px-2 py-2 bg-gray-400 dark:bg-gray-600 text-gray-700 dark:text-white rounded-r-lg hover:bg-gray-500 dark:hover:bg-gray-700"
                >
                  +
                </button>

                {errors.quantity && (
                  <p className="text-red-500 mt-1">La cantidad es requerida</p>
                )}

                {/* Precio */}
                <label className="block ml-12 mr-3 text-sm font-medium leading-6 text-gray-900 dark:text-white">
                  Precio:
                </label>
                <input
                  type="number"
                  step="0.01" // Permite valores decimales
                  {...register("price", { required: true })}
                  value={price === 0 ? "" : price}
                  onChange={(e) =>
                    handlePriceChange(parseFloat(e.target.value) || 0)
                  }
                  className="block w-24 text-center py-2 bg-gray-100 border border-gray-300 rounded-lg dark:bg-gray-900 dark:border-gray-700 dark:text-white transition duration-150 ease-in-out"
                  placeholder="0.00"
                />

                {errors.price && (
                  <p className="text-red-500 mt-1">El precio es requerido</p>
                )}
              </div>
            </div>
            <div className="col-span-full">
              <label className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-200">
                Imagen
              </label>
              <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10 dark:bg-gray-700">
                <div className="text-center">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt="Preview"
                      className="mx-auto h-32 w-32 object-cover rounded-lg"
                    />
                  ) : (
                    <svg
                      className="mx-auto h-12 w-12 text-gray-300"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      {/* ... SVG path ... */}
                    </svg>
                  )}
                  <div className="mt-4 flex text-sm leading-6 text-gray-600">
                    <label className="relative cursor-pointer rounded-md bg-gray-300 dark:bg-gray-500 font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
                      <span className="text-gray-950 dark:text-white m-3">
                        Subir archivo
                      </span>
                      <input
                        {...register("image")}
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={handleImageChange}
                      />
                    </label>
                  </div>
                  <p className="text-xs leading-5 text-gray-600">
                    PNG, JPG, GIF hasta 10MB
                  </p>
                </div>
              </div>
            </div>

            {/* Botones */}
            <div className="flex justify-end space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
              >
                {loading ? "Registrando..." : "Registrar"}
              </button>

              <Link to="/products">
                <button
                  type="button"
                  className="text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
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

export default RegisterProductPage;
