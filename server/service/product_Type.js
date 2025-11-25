import connectToDatabase from './database.js';
import multer from 'multer';
import express from 'express';
const app = express();
import { getQuery, insertQuery, deleteQuery, updateQuery, getByIdQuery } from './query.js'
const colums = { "prod_type": "string", "id_Prod": "int", "Description": "string", "Quantity_in_stock": "int", "price": "float", "picture": "string" };
const getProdType = async () => {
    try {
        let ProdTypes = await getQuery("Product_Type");
        //console.log(ProdTypes)
        return ProdTypes;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};
const getProdTypeById = async (id_Prod) => {
    try {
        let p = await getByIdQuery("Product_Type", `id_Prod = ${id_Prod}`);
        return p;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};


const addProdType = async (newProdType) => {
    // console.log("addClient")
    try {
        //console.log(newProdType)
        let nameValues = "";
        let values = "";
        for (const key in colums) {

            nameValues += key + ',';
            if (colums[key] == "string") {
                values += `'${newProdType[key]}',`;
            }
            else {
                values += newProdType[key] + ',';
            }

        }
        nameValues = nameValues.slice(0, -1);
        values = values.slice(0, -1);
        // console.log(nameValues);
        // console.log(values);
        let prodTypes = await insertQuery("Product_Type", nameValues, values);

        //console.log(Clients)
        return prodTypes;
    } catch (err) {
        console.error('Query ');
        return { "error": err };
    } finally {

    }
};

const deleteProdType = async (id_Prod) => {
    try {
        // Delete the client with the specified id
        // await deleteQuery("Clients", `id_Prod = ${id_Prod}`);
        await deleteQuery("Rent", `id_copy IN (
            SELECT id_copy
            FROM Product_Copies
            WHERE id_prod = ${id_Prod}
        )`);
        await deleteQuery("Product_Copies", `id_prod = '${id_Prod}'`);
        await deleteQuery("Product_Type", `id_Prod = '${id_Prod}'`);

        console.log(`Product Type with id_Prod ${id_Prod} deleted successfully.`);
    } catch (err) {
        console.error('Delete operation failed! Error:', err);
    }
};

const updateProdType = async (id_Prod, updatedData) => {
    try {
        const condition = `id_Prod='${id_Prod}'`;
        return await updateQuery("Product_Type", updatedData, condition);
    } catch (err) {
        console.error('Update operation failed! Error:', err);
        throw err; // זורק את השגיאה כדי שתוכל לטפל בה במקום אחר
    }
};



export { getProdType, addProdType, deleteProdType, updateProdType, getProdTypeById };
