//middleware/outh.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';


dotenv.config();

function generateAccessToken(user) {
    return jwt.sign(user, process.env.TOKEN_SECRET, { expiresIn: '1800s' });
}

function verifyToken(req, res, next) {
    const token = req.headers['authorization'];
    console.log(token)

    if (!token) {
        return res.status(401).send("Access Denied: No Token Provided!");
    }

    try {
        const verified = jwt.verify(token.split(" ")[1], process.env.TOKEN_SECRET); // Verify the token
        req.user = verified;
        next(); // Continue if the token is valid
    } catch (err) {
        res.status(403).send("Invalid Token");
    }
}

const validateTokenData = async (token) => {
    if (!token) {
        return { valid: false, message: "Access Denied: No Token Provided!" }; // עדכון להחזיר אובייקט
    }

    try {
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET); // פענוח הטוקן

        // בדיקת התאמה בין הסיסמה הרגילה לסיסמה המוצפנת
        const isMatch = await bcrypt.compare(process.env.USER_PASSWORD, decoded.passWord);

        if (decoded.email === process.env.USER_EMAIL && isMatch) {
            return true; // אם הכל תקין, מחזירים true
        } else {
            return false; // אם אין התאמה, מחזירים false
        }

    } catch (err) {
        console.error("Token validation error:", err); // הוספת לוג שגיאה
        return false; // במקרה של שגיאה בטוקן
    }
};

export { generateAccessToken, verifyToken, validateTokenData};