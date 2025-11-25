import express from "express";
import { CreditCard } from "../controller/creditCard.js";
import { verifyToken } from '../middleware/outh.js';

const creditCardRouter = express.Router();
const creditCardController = new CreditCard();

// Login route (no token verification needed)

// Registration route (no token verification needed)
creditCardRouter.post("/creditCard", verifyToken, creditCardController.add);

// Protected routes
creditCardRouter.get("/creditCard", verifyToken, creditCardController.getAll);
// creditCardRouter.get("/", verifyToken, creditCardController.getAll);
creditCardRouter.get("/creditCard/:num_credit_card",verifyToken, creditCardController.getById);

creditCardRouter.get("/creditCardEmail/:email",verifyToken, creditCardController.getByIdEmail);



creditCardRouter.delete("/:num_credit_card",verifyToken, creditCardController.delete);
creditCardRouter.put("creditCard/:num_credit_card",verifyToken, creditCardController.update);


export { creditCardRouter };