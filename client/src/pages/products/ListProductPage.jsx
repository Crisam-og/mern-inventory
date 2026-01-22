import { useEffect, useContext, useState } from "react";
import { useProduct } from "../../context/product/ProductContext";
import { FaRegTrashAlt, FaEdit, FaSearch, FaImage, FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { FcPlus } from "react-icons/fc";
import { Link } from "react-router-dom";

const ListProductPage = () => {
  const { getProducts, products, deleteProduct } = useProduct();
  const [searchTerm, setSearchTerm] = useState("");
  const [hasImageError, setHasImageError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const productsPerPage = 15;

  useEffect(() => {
    getProducts();
  }, []);

  const handleImageError = () => {
    //console.log('Error loading image:', product.image);
    setHasImageError(true);
  };
  useEffect(() => {
    // Filter products based on search term and category
    const filtered = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "" || product.category._id === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    setFilteredProducts(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [searchTerm, selectedCategory, products]);

  // Get unique categories from products
  const categories = [...new Set(products.map((p) => p.category._id))].map(
    (categoryId) => {
      const product = products.find((p) => p.category._id === categoryId);
      return product.category;
    }
  );

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <>
      <div className="mt-4 ml-5">
        <div className="m-8">
        <h5 className="text-2xl text-center font-bold tracking-tight text-gray-900 dark:text-white">
            Catálogo de Productos
          </h5>
          </div>
          <div className="m-8 pt-3">
          <Link to="/add-product">
            <a className="font-bold rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-3 text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80">
              Nuevo Producto <FcPlus className="inline-block text-lg" />
            </a>
          </Link>
          </div>
        
          
      </div>

      <div className="mt-1 mr-5 ml-5">
        {/* Search and Filter Section */}
        <div className="m-8 flex flex-wrap gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category Filter */}
          <select
            className="px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Todas las categorías</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap m-8">
          {currentProducts.map((p, index) => {
            return (
              <div
                className="mx-8 mt-5 w-60 transform overflow-hidden rounded-lg bg-white dark:bg-slate-800 shadow-md duration-300 hover:scale-105 hover:shadow-lg"
                key={index}
              >
                <a>
                  {!hasImageError && p.image ? (
                    <img
                      className="object-contain h-64 w-96 p-5 rounded-t-lg"
                      src={p.image}
                      alt={p.name}
                      onError={handleImageError}
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-48 w-auto m-5 flex items-center justify-center bg-gray-100 dark:bg-gray-700">
                      <FaImage className="object-contain h-64 w-12 text-gray-400" />
                    </div>
                  )}
                </a>

                <div className="px-5">
                  <div className="mb-2 rounded-full bg-cyan-600 py-0.5 px-2.5 border border-transparent text-xs text-white transition-all shadow-sm w-24 text-center">
                    {p.category.name}
                  </div>
                  <a>
                    <h5 className="mb-2 text-lg font-medium dark:text-white text-gray-900">
                      {p.name}
                    </h5>
                  </a>
                  <div className="flex items-center mt-2.5 mb-5">
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-300">
                        Stock: {p.quantity} und.
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded ms-auto ${
                        p.status
                          ? "bg-green-500 text-green-800 dark:bg-green-500 dark:text-white"
                          : "bg-red-800 text-red-800 dark:bg-red-200 dark:text-red-800"
                      }`}
                    >
                      {p.status ? "En stock" : "Agotado"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-gray-900 dark:text-white">
                      S/. {p.price}
                    </span>

                    <div className="px-1 py-4">
                      <Link to= {`/update-product/${p._id}`}> 
                      <button 
                        className="inline-block mr-3 font-medium text-yellow-600 dark:text-yellow-500 hover:underline"
                      >
                        <FaEdit />
                      </button>
                      </Link>
                          
                      <button
                        onClick={()=>{ deleteProduct(p._id) }}
                        className="inline-block font-medium text-red-600 dark:text-red-500 hover:underline"
                      >
                        <FaRegTrashAlt />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8 mb-8 space-x-2">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-blue-700 text-white hover:bg-blue-600"
              }`}
            >
              <FaAngleLeft></FaAngleLeft>
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => paginate(i + 1)}
                className={`px-4 py-2 rounded-lg ${
                  currentPage === i + 1
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg ${
                currentPage === totalPages
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              <FaAngleRight></FaAngleRight>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default ListProductPage;
