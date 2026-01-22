import mongoose from "mongoose";

const saleSchema = new mongoose.Schema({
    cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
    total: { type: Number, required: true },
    fecha: { type: Date, default: Date.now },
});

export default mongoose.model('Sale', saleSchema)