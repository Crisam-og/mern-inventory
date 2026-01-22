import Category from "../model/categoryModel.js"

export const create = async(req, res) => {
    try {
        const newCategory = new Category(req.body);
        const { name } = newCategory;

        const categoryExists = await Category.findOne({ name });
        if (categoryExists) {
            return res.status(409).json({ errorMessage: "Category already exists" });
        }
        const savedData = await newCategory.save();
        res.status(201).json(savedData);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

export const getAllCategories = async(req, res) => {
    try {
        const categoriesData = await Category.find().populate('name');
        if(!categoriesData || categoriesData.length === 0){
            return res.status(404).json({ message: "No categories found" });
        }
        res.status(201).json(categoriesData);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

export const updateCategory = async(req, res) => {
    try{
        const id = await req.params.id;
        const categoryExists = await Category.findById(id);
        
        if(!categoryExists){
            return res.status(404).json({ message: "Category not found" });
        }
        const updatedCategory = await Category.findByIdAndUpdate(id, req.body, {
            new: true,
        });
        res.status(200).json(updatedCategory);
    }catch(error){
        res.status(500).json({ errorMessage: error.message });
    }
};

export const deleteCategory = async(req, res) => {
    try{
        const id = await req.params.id;
        const categoryExists = await Category.findById(id);
        
        if(!categoryExists){
            return res.status(404).json({ message: "Category not found" });
        }
        await Category.findByIdAndDelete(id);
        res.status(204).json({ message: "Category deleted successfully" });
    }catch(error){
        res.status(500).json({ errorMessage: error.message });
    }
};