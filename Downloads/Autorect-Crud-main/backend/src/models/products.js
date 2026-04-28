import { Schema, model } from "mongoose"; // importamos Schema y model de Mongoose

// Definimos el esquema de productos con los campos name, description, price y stock
const productsSchema = new Schema({
    name:{ // el nombre del producto es un string requerido
        type: String,
        required: true
    },
    description: { // la descripción del producto es un string opcional
        type: String
    },
    price: { // el precio del producto es un Decimal128 requerido
        type: Schema.Types.Decimal128,
        required: true
    }, stock: { // el stock del producto es un número requerido
        type: Number,
        required: true
    },
    status: { // el estado del producto es un string con valores permitidos y un valor por defecto
        type: String,
        enum: ["Top", "Estable", "Bajo"],
        default: "Estable",
    },
    category: { // la categoría del producto es un string opcional
        type: String,
    },
    supplier: { // el proveedor del producto es un string opcional
        type: String,
    },
    sku: { // el SKU del producto es un string opcional
        type: String,
    },
}, {
    timestamps: true, // agrega campos createdAt y updatedAt automáticamente
    strict: false // permite guardar campos adicionales que no estén definidos en el esquema (opcional)
})

export default model("products", productsSchema) // exportamos el modelo de productos para usarlo en los controladores y rutas