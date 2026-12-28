import jwt from 'jsonwebtoken'; 

const verifyUserToken = (req, res, next) => {
    const token = (req.headers.authorization || req.cookies.token)?.split(' ')[1];
    if(!token) return res.status(401).json({ message: "Access denied. Please log in." });
    try{
        req.user = jwt.verify(token, process.env.JWT_USER_SECRET);
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token." });
    }

}
export default verifyUserToken;