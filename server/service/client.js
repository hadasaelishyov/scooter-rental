//service/client.js
import connectToDatabase from './database.js';
import { getQuery, insertQuery, deleteQuery, updateQuery, getByIdQuery } from './query.js'
import bcrypt from 'bcrypt';
import { verifyToken, generateAccessToken } from '../middleware/outh.js'; 
const colums = { "name": "string", "phone": "string", "email": "string", "passWord": "string" };

// login client
const login = async (client) => {
    try {
        const { email, passWord } = client;
        
        // הודעות דיבוג 
        console.log("Client object:", client); // לוודא שהמידע אכן מגיע כמו שצריך

        let existingClients = await getByIdQuery("Clients", `email = '${email}'`);
        console.log(existingClients);

        if (existingClients.length === 0) {
            return { status: 401, message: 'Auth failed' };
        }

        const [user] = existingClients;
        const isMatch = await bcrypt.compare(passWord, user.passWord); // שינוי ל-passWord

        console.log(isMatch);

        if (!isMatch) {
            return { status: 401, message: 'Auth failed' };
        }

        // יצירת JWT token
        const token = generateAccessToken({
            email: user.email,
            passWord: user.passWord 
        });

        return { status: 200, message: 'Auth successful', token };
    } catch (err) {
        console.error('Login failed! Error:', err);
        return { status: 500, message: 'failed' };
    }
};



// Add new client to SQL database
const signUp = async (newClient) => {
    try {
        let existingClients = await getByIdQuery("Clients", `email = '${newClient.email}'`);
        console.log(existingClients);

        if (existingClients.length >= 1) {
            return { status: 401, message: 'Email already exists' };
        }

        // Hashing the password
        const hashedPassword = await bcrypt.hash(newClient.passWord, 10);

        // Preparing columns and values for SQL insertion
        let nameValues = "";
        let values = "";
        const clientData = { ...newClient, passWord: hashedPassword }; // Using hashed password

        for (const key in colums) {
            nameValues += key + ',';
            if (colums[key] === "string") {
                values += `'${clientData[key]}',`;
            } else {
                values += clientData[key] + ',';
            }
        }

        nameValues = nameValues.slice(0, -1); // Remove last comma
        values = values.slice(0, -1); // Remove last comma

        // Insert new client into SQL database
        let clients = await insertQuery("Clients", nameValues, values);
        return { status: 200, message: 'User created', clients };
    } catch (err) {
        console.error('SignUp failed! Error:', err);
        return { status: 500, message: 'Server error' };
    }
};

const getClients = async () => {
    try {
        let Clients = await getQuery("Clients");
        //console.log(Clients)
        return Clients;
    } catch (err) {
        console.error('Query failed! Error:', err);
        console.log(Clients);
        return [];
    } finally {

    }
};

const getClientById = async (email) => {
    try {
        let client = await getByIdQuery("Clients", `email = '${email}'`);
        //console.log(client)
        return client;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};

const addClients = async (newClient) => {
    // console.log("addClient")
    try {
        let nameValues = "";
        let values = "";
        for (const key in colums) {
            nameValues += key + ',';
            if (colums[key] == "string")
                values += `'${newClient[key]}',`;
            else
                values += newClient[key] + ',';
        }
        nameValues = nameValues.slice(0, -1);
        values = values.slice(0, -1);
        //console.log(nameValues);
        //console.log(values);
        let clients = await insertQuery("Clients", nameValues, values);
        //console.log(Clients)
        return clients;
    } catch (err) {
        console.error('Query ');
        return { "error": "err" };
    } finally {

    }
};

const deleteClient = async (email) => {
    try {
        // Delete the client with the specified id
        // await deleteQuery("Clients", `email = ${email}`);
        await deleteQuery("Clients", `email = '${email}'`);


        console.log(`Client with email ${email} deleted successfully.`);
    } catch (err) {
        console.error('Delete operation failed! Error:', err);
    }
};

const updateClient = async (email, updatedData) => {
    try {
        const condition = `email='${email}'`;
        return await updateQuery("Clients", updatedData, condition);
    } catch (err) {
        console.error('Update operation failed! Error:', err);
        throw err; // זורק את השגיאה כדי שתוכל לטפל בה במקום אחר
    }
};



export { getClients, addClients, deleteClient, updateClient, getClientById, signUp, login };
