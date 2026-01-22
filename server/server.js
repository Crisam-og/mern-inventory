import express from "express"
import mongoose from "mongoose"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import morgan from "morgan"
import cookieParser from "cookie-parser"
import cors from "cors"
import categoryRoute from "./routes/categoryRoute.js";
import productRoute from "./routes/productRoute.js";
import userRoute from "./routes/userRoute.js";
import loginRoute from "./routes/loginRoute.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    // methods: ["GET", "POST", "PUT", "DELETE"]
}));
app.use(bodyParser.json());
app.use(morgan('dev'));
app.use(cookieParser());
dotenv.config();

const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;

mongoose
    .connect(MONGOURL)
    .then(() =>{
        console.log("Connected to MongoDB")
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        });
    })
    .catch(error => console.log(error));

    // Aplicar las rutas a la app
app.use("/api", categoryRoute);  // Ruta para categorías
app.use("/api", productRoute);     // Ruta para productos
app.use("/api", userRoute);
app.use("/api", loginRoute);