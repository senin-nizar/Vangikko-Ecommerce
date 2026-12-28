import bcrypt from 'bcryptjs';
import Admin from '../model/Admin.js';
import jwt from 'jsonwebtoken';


export const adminLogin = async (req, res) => {
    try{
        const { email, password } = req.body || {};
        const admin = await Admin.findOne({ email: email?.toLowerCase().trim() });

        if(!admin || !password || !(await bcrypt.compare(password, admin.password))){
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: admin._id,role: "admin" }, process.env.JWT_ADMIN_SECRET, { expiresIn: '1d' });
    
        res.json({ token });
    } catch (error) {
        res.status(500).json({ message: "Login failed" });
    }

}   