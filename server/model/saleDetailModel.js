import mongoose from "mongoose";

const saleDetailsSchema = new mongoose.Model({
    sale :{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Sale',
        required: true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    subtotal:{
        type: Number,
        required: true
    }
});

export default mongoose.model('SaleDetails', saleDetailsSchema);