import connectToDatabase from './database.js';
import { getQuery, insertQuery, deleteQuery, updateQuery, getByIdQuery, getRentalsActive, getRentalsbyEmail, getSumOfRents, getRentalsOld } from './query.js'
const colums = { "email": "string", "id_copy": "int", "timeSrart": "datetime", "status": "bit", "id_rent": "int", "timeEnd": "datetime" };

const getRents = async () => {
    try {
        let Rents = await getQuery("rent");
        //console.log(Rents)
        return Rents;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};
const getactiverent = async () => {
    try {
        let Rents = await getRentalsActive();
        //console.log(Rents)
        return Rents;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};
const getoldrent = async () => {
    try {
        let Rents = await getRentalsOld();
        //console.log(Rents)
        return Rents;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};
const getSumOfRent = async () => {
    try {
        let r = await getSumOfRents()
        return r;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};
const getRentById = async (id_rent) => {
    try {
        let r = await getByIdQuery("rent", `id_rent = ${id_rent}`);
        return r;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};

const getRentByEmail = async (id_rent) => {
    try {
        let r = await getRentalsbyEmail(id_rent);
        return r;
    } catch (err) {
        console.error('Query failed! Error:', err);
        return [];
    } finally {

    }
};



const addRents = async (newRent) => {
    try {
        let nameValues = "";
        let values = "";
        for (const key in colums) {
            nameValues += key + ',';
            if (colums[key] == "string") {
                values += `'${newRent[key]}',`;
            } else if (colums[key] == "datetime") {
                // המרת התאריך לפורמט SQL בלי 'T'
                const dateValue = new Date(newRent[key]);
                // קבלת השעה המקומית
                const localDateValue = new Date(dateValue.getTime() - (dateValue.getTimezoneOffset() * 60000));
                const formattedDate = localDateValue.toISOString().slice(0, 19).replace('T', ' ');
                values += `'${formattedDate}',`;
            } else {
                values += newRent[key] + ',';
            }
        }
        nameValues = nameValues.slice(0, -1);
        values = values.slice(0, -1);

        let rents = await insertQuery("rent", nameValues, values);
        return rents;
    } catch (err) {
        console.error('Query Error:', err);
        return { "error": "err" };
    }
};

const deleteRent = async (id_rent) => {
    try {
        // Delete the rent with the specified id
        // await deleteQuery("Rents", `id_rent = ${id_rent}`);
        await deleteQuery("rent", `id_rent = ${id_rent}`);


        console.log(`Rent with id_rent ${id_rent} deleted successfully.`);
    } catch (err) {
        console.error('Delete operation failed! Error:', err);
    }
};

const updateRent = async (id_rent, updatedData) => {
    try {
        const condition = `id_rent='${id_rent}'`;
        return await updateQuery("rent", updatedData, condition);
    } catch (err) {
        console.error('Update operation failed! Error:', err);
        throw err; // זורק את השגיאה כדי שתוכל לטפל בה במקום אחר
    }
};



export { getRents, addRents, deleteRent, updateRent, getRentById, getactiverent, getRentByEmail, getSumOfRent, getoldrent };
