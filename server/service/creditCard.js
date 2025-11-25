//service/client.js
import connectToDatabase from './database.js';
import CryptoJS from 'crypto-js';
import dotenv from 'dotenv';
dotenv.config();

import { getQuery, insertQuery, deleteQuery, updateQuery, getByIdQuery } from './query.js'
const colums = { "num_credit_card": "string", "tokef": "string", "cvv": "string", "email": "string", "id_client": "string" };
const getCreditCards = async () => {
    try {
        let CreditCards = await getQuery("creditCard");
        //console.log(CreditCards)
        return CreditCards;
    } catch (err) {
        console.error('Query failed! Error:', err);
        console.log(CreditCards);
        return [];
    } finally {

    }
};

const getCreditCardById = async (num_credit_card) => {
    try {
        let creditCard = await getByIdQuery("creditCard", `num_credit_card = '${num_credit_card}'`);
        //console.log(creditCard)
        return creditCard;
    } catch (err) {
        console.error('Query failed! Error:', err);
        console.log(creditCard);

        return [];
    } finally {

    }
};


const getCreditCardByIdEmail = async (email) => {
    try {
        let creditCard = await getByIdQuery("creditCard", `email = '${email}'`);
        //console.log(creditCard)
        return creditCard;
    } catch (err) {
        console.error('Query failed! Error:', err);
        console.log(creditCard);

        return [];
    } finally {

    }
};








const addCreditCards = async (newCreditCard) => {
    const credit_number = CryptoJS.AES.encrypt(newCreditCard.num_credit_card, process.env.secretKey).toString();

    newCreditCard.num_credit_card = credit_number;
    try {
        let nameValues = "";
        let values = "";
        for (const key in colums) {
            nameValues += key + ',';
            if (colums[key] == "string")
                values += `'${newCreditCard[key]}',`;
            else
                values += newCreditCard[key] + ',';
        }
        nameValues = nameValues.slice(0, -1);
        values = values.slice(0, -1);
        //console.log(nameValues);
        //console.log(values);
        let creditCards = await insertQuery("creditCard", nameValues, values);
        //console.log(CreditCards)
        return creditCards;
    } catch (err) {
        console.error('Query ');
        return { "error": "err" };
    } finally {

    }
};

const deleteCreditCard = async (num_credit_card) => {
    try {
        // Delete the creditCard with the specified id
        // await deleteQuery("CreditCards", `num_credit_card = ${num_credit_card}`);
        await deleteQuery("CreditCards", `num_credit_card = '${num_credit_card}'`);


        console.log(`CreditCard with num_credit_card ${num_credit_card} deleted successfully.`);
    } catch (err) {
        console.error('Delete operation failed! Error:', err);
    }
};






const updateCreditCard = async (num_credit_card, updatedData) => {
    try {
        const condition = `num_credit_card='${num_credit_card}'`;
        return await updateQuery("CreditCard", updatedData, condition);
    } catch (err) {
        console.error('Update operation failed! Error:', err);
        throw err; // זורק את השגיאה כדי שתוכל לטפל בה במקום אחר
    }
};










export { getCreditCards, addCreditCards, deleteCreditCard, updateCreditCard, getCreditCardById, getCreditCardByIdEmail };
