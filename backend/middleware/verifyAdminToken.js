import jwt from 'jsonwebtoken';

const verifyAdminToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1]; //split it into "Bearer <token>" and get the token part
    if(!token)return res.status(401).json({ message: "Access denied. No token provided." });
    try{
        const decoded = jwt.verify(token, process.env.JWT_ADMIN_SECRET);
        if(decoded.role !== "admin") return res.status(403).json({ message: "Access denied. Not an admin." });
        req.admin = decoded;
        next();
    }
    catch(error){
        res.status(400).json({ message: "Invalid token" });
    }
}

export default verifyAdminToken;