//controller/client.js
import { getClients, addClients, deleteClient, updateClient, getClientById, login, signUp } from '../service/client.js';
import { verifyToken } from '../middleware/outh.js'; 

export class Client {

    login = async (req, res) => {
        try {
            const { email, passWord } = req.body;
            const result = await login({ email, passWord });

            if (result.status === 200) {
                return res.json(result);
            } else {
                return res.status(result.status).json({ message: result.message });
            }
        } catch (error) {
            console.error('Login error:', error);
            return res.status(500).json({ error: error.message });
        }
    };

    signUp = async (req, res) => {
        try {
            const newClient = req.body;
            const result = await signUp(newClient);
            return res.status(result.status).json({ message: result.message, clients: result.clients });
        } catch (error) {
            console.error('SignUp error:', error);
            return res.status(500).json({ error: error.message });
        }
    };

    getAll = async (req, res) => {
            try {
                let clients = await getClients();
                res.json(clients);
            } catch (error) {
                console.error('There was an error:', error.message);
                res.status(500).json({ error: error.message });
            }
    };

    // Get client by email - protected by verifyToken
    getById = async (req, res) => {
        verifyToken(req, res, async () => {
            try {
                const email = req.params.email;
                let client = await getClientById(email);
                
                if (client.length === 0) {
                    return res.status(404).json({ error: "Client not found" });
                }
                
                res.json(client);
    
            } catch (error) {
                console.error('There was an error:', error.message);
                res.status(500).json({ error: error.message });
            }
        });
    };

    // Add new client - לא מוגן ב-token
    add = async (req, res) => {
        try {
            console.log("Registration attempt:", req.body);
            let newClient = req.body;
            let client = await addClients(newClient);
            console.log("New client added:", client);
            res.status(201).json({ message: "Client registered successfully", client: client });
        } catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({ error: error.message });
        }
    };

    // Delete client by email - protected by verifyToken
    delete = async (req, res) => {
        verifyToken(req, res, async () => {
            try {
                let email = req.params.email;
                await deleteClient(email);
                res.json({ message: "Client deleted successfully" });
            } catch (error) {
                console.error('There was an error:', error.message);
                res.status(500).json({ error: error.message });
            }
        });
    };

    // Update client by email - protected by verifyToken
    update = async (req, res) => {
        verifyToken(req, res, async () => {
            try {
                const email = req.params.email;
                const updatedData = req.body;
                const client = await updateClient(email, updatedData);
                res.json({ message: "Client updated successfully", client: client });
            } catch (error) {
                console.error('There was an error:', error.message);
                res.status(500).json({ error: error.message });
            }
        });
    };
}
