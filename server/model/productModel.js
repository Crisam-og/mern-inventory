import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true , min: 0},
    quantity: { type: Number, required: true, min: 0 },
    category: { type: mongoose.Schema.Types.ObjectId, ref:'Category', required: true },
    image: { type: String, default: "", trim: true },
    status: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model('Product', productSchema)