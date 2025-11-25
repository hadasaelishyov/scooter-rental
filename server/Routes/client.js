//Routes/client.js
import express from "express";
import { Client } from "../controller/client.js";
import { verifyToken } from '../middleware/outh.js';

const clientRouter = express.Router();
const clientController = new Client();

// Login route (no token verification needed)
clientRouter.post("/client/login", clientController.login);
clientRouter.post("/client/signup", clientController.signUp);

// Registration route (no token verification needed)
clientRouter.post("/client", clientController.add);

// Protected routes
clientRouter.get("/client", clientController.getAll);
// clientRouter.get("/", verifyToken, clientController.getAll);
clientRouter.get("/client/:email", verifyToken, clientController.getById);
clientRouter.delete("/client/:email", verifyToken, clientController.delete);
clientRouter.put("/client/:email", verifyToken, clientController.update);

export { clientRouter };