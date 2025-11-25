import express from "express";
import path from "path";
import { validateTokenData, verifyToken } from "./middleware/outh.js"
import CryptoJS from 'crypto-js';
import dotenv from 'dotenv';
dotenv.config();

import multer from "multer";
import { clientRouter } from './Routes/client.js'
import { prodTypeRouter } from './Routes/product_Type.js'
import { pcopyRouter } from './Routes/product_copies.js'
import { rentRouter } from "./Routes/rent.js";
import { creditCardRouter } from "./Routes/creditCard.js";

import cors from 'cors'
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, '../client/images/'); // התיקייה בה נשמרות התמונות
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // שם ייחודי לתמונה
    }
});

const upload = multer({ storage: storage });
const app = express();
const port = process.env.port | 3000
// הגדרת middlewares
app.use(express.static('client')); // כדי לשמש את הלקוח בקבצים סטטיים (כולל client.js)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// טיפול בנתונים מהטופס ושמירת התמונה

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("hello express")
})
app.post('/upload', upload.single('image'), (req, res) => {
    const { description, price, product, quantity } = req.body;
    const image = req.file.filename; // שם הקובץ שהועלה

    // יצירת אובייקט המכיל את כל הנתונים
    const userData = {
        description: description,
        image: image,
        price: price,
        product: product,
        quantity: quantity
    };
    res.send(userData);
});
app.get('/decryption/:card', verifyToken, async (req, res) => {
    const bytes = CryptoJS.AES.decrypt(req.params.card, process.env.secretKey);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    res.send(decrypted);
})

app.post('/validate-token', async (req, res) => {
    console.log("Received request:", req.body);
    const { token } = req.body;

    try {
        const isValid = await validateTokenData(token);
        res.json({ isValid });
    } catch (error) {
        console.error('Error validating token:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.post("/client/login", clientRouter);
app.post("/client/signup", clientRouter);

app.get("/client", clientRouter);
app.get("/client/:email", clientRouter);
app.post("/client", clientRouter);
app.delete("/client/:email", clientRouter);
app.put("/client/:email", clientRouter);


app.get("/prodType", prodTypeRouter);
app.get("/prodType/:id_Prod", prodTypeRouter);
app.post("/prodType", prodTypeRouter);
app.delete("/prodType/:id_Prod", prodTypeRouter);
app.put("/prodType/:id_Prod", prodTypeRouter);

app.get("/pcopy", pcopyRouter);
app.get("/pcopy/:id_Prod", pcopyRouter);
app.get("/pcopyCopy/:id_copy", pcopyRouter);
app.post("/pcopy", pcopyRouter);
app.delete("/pcopy/:id_copy", pcopyRouter);
app.put("/pcopy/:id_copy", pcopyRouter);

app.get("/rent", rentRouter);
app.get("/rentalsActive", rentRouter);
app.get("/oldRentals", rentRouter);
app.get("/rent/:id_rent", rentRouter);
app.get("/rentSum/", rentRouter);
app.get("/rentEmail/:email", rentRouter);
app.post("/rent", rentRouter);
app.delete("/rent/:id_rent", rentRouter);
app.put("/rent/:id_rent", rentRouter);

app.get("/creditCard", creditCardRouter);
app.get("/creditCard/:num_credit_card", creditCardRouter);
app.get("/creditCardEmail/:email", creditCardRouter);
app.post("/creditCard", creditCardRouter);
app.delete("/creditCard/:num_credit_card", creditCardRouter);
app.put("/creditCard/:num_credit_card", creditCardRouter);

app.listen(port, () => {
    //  console.log( process.env)
    console.log(`Example app listening on port ${port}`)
})