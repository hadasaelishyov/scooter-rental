//controller/creditCardt.js
import { getCreditCards, addCreditCards, deleteCreditCard, updateCreditCard, getCreditCardById,getCreditCardByIdEmail } from '../service/creditCard.js';
import { generateAccessToken, verifyToken } from '../middleware/outh.js';

export class CreditCard {

    // Function for login
    login = async (req, res) => {
        try {
            console.log("Login attempt:", req.body); // Log the incoming data
            const { email, password } = req.body;
            let user = await getCreditCardById(email);
            console.log("User found:", user); // Log the user data
            if (user && user[0] && user[0].passWord === password) {
                const token = generateAccessToken({ email: user[0].email, id: user[0].id });
                res.json({ token, user: { name: user[0].name, email: user[0].email } });
            } else {
                res.status(400).json({ error: "Invalid email or password" });
            }
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ error: error.message });
        }
    };

    // Get all creditCardts - protected by verifyToken
    getAll = async (req, res) => {
        try {
            let creditCardts = await getCreditCards();
            res.json(creditCardts);
        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).json({ error: error.message });
        }
    };

    // Get creditCard by num_credit_card - protected by verifyToken
    getById = async (req, res) => {
        try {
            const num_credit_card = req.params.num_credit_card;
           
            let creditCard = await getCreditCardById(num_credit_card);
            
            if (creditCard.length === 0) {
                return res.status(404).json({ error: "CreditCard not found" });
            }
            
            res.send(creditCard);
    
        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).json({ error: error.message });
        }
    };

    getByIdEmail = async (req, res) => {
        try {
            const email = req.params.email;
           
            let creditCard = await getCreditCardByIdEmail(email);
            

            
            res.send(creditCard);
    
        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).json({ error: error.message });
        }
    };



   
    

  








    // Add new creditCardt - not protected by verifyToken
    add = async (req, res) => {
        try {
            console.log("Registration attempt:", req.body); // Log the incoming data
            let newCreditCard = req.body;
            let creditCard = await addCreditCards(newCreditCard);
            console.log("New creditCard added:", creditCard); // Log the new creditCardt data
            res.status(201).json({ message: "CreditCard registered successfully", creditCard: creditCard });
        } catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({ error: error.message });
        }
    };

    // Delete creditCardt by num_credit_card - protected by verifyToken
    delete = async (req, res) => {
        try {
            let num_credit_card = req.params.num_credit_card;
            let creditCard=await deleteCreditCard(num_credit_card);
            res.send(creditCard);
            res.json({ message: "CreditCard deleted successfully" });
        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).json({ error: error.message });
        }
    }


   

    // Update creditCardt by num_credit_card - protected by verifyToken
    update = async (req, res) => {
        try {
            const num_credit_card = req.params.num_credit_card;
            console.log(req.params.num_credit_card)
            const updatedData = req.body;
            const creditCard = await updateCreditCard(num_credit_card, updatedData);
            res.json({ message: "CreditCard updated successfully", creditCard: creditCard });
        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).json({ error: error.message });
        }
    } 
    
    


    // update = async (req, res) => {
    //     try {
    //         const num_credit_card = req.params.num_credit_card; // נניח שהדוא"ל הוא חלק מהנתונים לעדכון
    //         const updatedData = req.body; // הנתונים החדשים לעדכון
           
    //         const creditCard = await updateCreditCard(num_credit_card, updatedData);
    //         res.send(creditCard);
    //     } catch (error) {
    //         console.error('there was an error:', error.message);
    //         res.status(500).send(error.message);
    //     }
    // } 
}