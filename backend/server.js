import express from "express"
import cors from "cors"
import connectDB from "./config/db.js";
import "dotenv/config";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes); 
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin/category", categoryRoutes);



app.get("/",(req,res)=>{
    res.send("Vangikko API running");
})
connectDB();
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
    
})