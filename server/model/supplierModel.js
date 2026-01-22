import mongoose from "mongoose";

const supplierSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    contactName: {
        type: String, },
    contactEmail: {
        type: String,
        required: true,
        unique: true
    },
    contactPhone: {
        type: String,
        required: true
    },
});

export default mongoose.model('Suppliers', supplierSchema);