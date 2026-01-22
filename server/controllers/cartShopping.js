import Sale from '../model/saleModel.js'
import SaleDetails from '../model/detailSale.js'

export const createSaleWithDetails = async (req, res) => {
    const { cliente, total, fecha, detalles } = req.body;

    try {
        // Crear la venta
        const newSale = new Sale({
            cliente,
            total,
            fecha
        });
        const savedSale = await newSale.save();

        // Crear los detalles de la venta
        const saleDetailsPromises = detalles.map(detalle => {
            const newSaleDetail = new SaleDetails({
                sale: savedSale._id,
                product: detalle.product,
                quantity: detalle.quantity,
                price: detalle.price,
                subtotal: detalle.quantity * detalle.price
            });
            return newSaleDetail.save();
        });

        await Promise.all(saleDetailsPromises);

        res.status(201).json({
            message: "Venta y detalles creados exitosamente",
            sale: savedSale
        });
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};