import Product from "../model/productModel.js";
import { uploadImage } from "../uploads/googleCloudConfig.js";

export const createProduct = async (req, res) => {
  const { name, description, price, quantity, category, status } = req.body;
  
  try {
    // Verificar si ya existe un producto con ese nombre
    const nameExists = await Product.findOne({ name });
    if (nameExists) {
      return res
        .status(409)
        .json({ message: "Ya existe un producto con este nombre" });
    }

    // Subir imagen a Google Cloud Storage si existe
    let imageUrl = '';
    if (req.file) {
      imageUrl = await uploadImage(req.file);
    }

    const newProduct = new Product({
      name,
      description,
      price: Number(price),
      quantity: Number(quantity),
      category,
      image: imageUrl,
      status,
    });

    const savedData = await newProduct.save();
    res.status(201).json(savedData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllProduct = async (req, res) => {
  try {
    const productsData = await Product.find()
      .populate('category', 'name') // Esto añadirá el nombre de la categoría
    
    if (!productsData || productsData.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }
    
    res.status(200).json(productsData);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    const productExists = await Product.findById(id);
    if (!productExists) {
      return res.status(409).json({ message: "Product not found" });
    }
    res.status(200).json(productExists);
  } catch (error) {
    res.status(404).json({ message: "Product not found" });
  }
};

export const updateProduct = async (req, res) => {   
  try {
    const id = req.params.id;
    const productExists = await Product.findById(id);
    
    if (!productExists) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Preparar datos de actualización
    const updateData = { ...req.body };
    
    // Si hay una nueva imagen
    if (req.file) {
      // Primero, eliminar la imagen anterior si existe
      if (productExists.image) {
        try {
          await deleteImage(productExists.image);
        } catch (deleteError) {
          console.error('Error al eliminar imagen anterior:', deleteError);
        }
      }

      // Subir nueva imagen a Google Cloud Storage
      const imageUrl = await uploadImage(req.file);
      updateData.image = imageUrl;
    }

    // Actualizar el producto
    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ 
      errorMessage: error.message,
      errorStack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  } 
};
export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const productExists = await Product.findById(id);
    if (!productExists) {
      return res.status(409).json({ message: "Product not found" });
    }
    await Product.findByIdAndDelete(id);
    res.status(200).json({ message: "Product deleted successfully", productExists });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const searchProduct = async (req, res) => {
  try {
    const { name } = req.query;
    const productExists = await Product.findOne({ name });
    if (!productExists) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(productExists);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};
