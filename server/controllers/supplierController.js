import Supplier from '../model/supplierModel.js'

export const create = async(req, res) => {
    try {
        const newSupplier = new Supplier(req.body)
        const { name } = newSupplier;

        const nameExists = await Supplier.findOne({ name });
        if (nameExists) {
            return res.status(400).json({ message: 'Supplier already exists.' })
        }
        const savedData = await Supplier.save();
        res.status(201).json(savedData)
    } catch (error) {
        res.status(400).json({ errorMessage: error.message })
    }
};