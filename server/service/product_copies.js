import connectToDatabase from './database.js';
import { getQuery, insertQuery, deleteQuery, updateQuery, getByIdQuery } from './query.js'
const colums = { "id_Prod": "int", "id_copy": "int", "city": "string", "street": "string", "status": "bit", "house_number": "string" };
const getPcopys = async () => {
    try {
        let Pcopys = await getQuery("product_copies");
        //console.log(Pcopys)
        return Pcopys;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};

const getPcopysById = async (id_Prod) => {
    try {
        let p = await getByIdQuery("product_copies", `id_Prod = '${id_Prod}'`);
        //console.log(client)
        return p;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};
const getPcopysByIdCopy = async (id_copy) => {
    try {
        let p = await getByIdQuery("product_copies", `id_copy = '${id_copy}'`);
        //console.log(client)
        return p;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};

const addPcopys = async (newPcopy) => {
    // console.log("addPcopy")
    try {
        let nameValues = "";
        let values = "";
        for (const key in colums) {
            nameValues += key + ',';
            if (colums[key] == "string")
                values += `'${newPcopy[key]}',`;
            else
                values += newPcopy[key] + ',';
        }
        nameValues = nameValues.slice(0, -1);
        values = values.slice(0, -1);
        //console.log(nameValues);
        //console.log(values);
        let pcopys = await insertQuery("Product_Copies", nameValues, values);
        //console.log(Pcopys)
        return pcopys;
    } catch (err) {
        console.error('Query ');
        return { "error": "err" };
    } finally {

    }
};

const deletePcopy = async (id_copy) => {
    try {
        // Delete the pcopy with the specified id
        // await deleteQuery("Pcopys", `id_prod = ${id_prod}`);
        await deleteQuery("Rent", `id_copy IN (
            SELECT id_copy
            FROM Product_Copies
            WHERE id_copy = ${id_copy}
        )`);
        await deleteQuery("product_copies", `id_copy = '${id_copy}'`);
        

        console.log(`Pcopy with id_copy ${id_copy} deleted successfully.`);
    } catch (err) {
        console.error('Delete operation failed! Error:', err);
    }
};

const updatePcopy = async (id_copy, updatedData) => {
    try {
        const condition = `id_copy='${id_copy}'`;
        return await updateQuery("product_copies", updatedData, condition);
    } catch (err) {
        console.error('Update operation failed! Error:', err);
        throw err; // זורק את השגיאה כדי שתוכל לטפל בה במקום אחר
    }
};



export { getPcopys, addPcopys, deletePcopy, updatePcopy, getPcopysById ,getPcopysByIdCopy};
