import jwt from 'jsonwebtoken';

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: "Token required"
        });
    }
    const token = authHeader.split(' ')[1];
    //jwt.verify(token, secretKey, options);

    try {
        const decode = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        req.user = decode;
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
    next();
}


export default authenticateToken