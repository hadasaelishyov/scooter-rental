import connectToDatabase from './database.js';
import sql from 'mssql';
const executeQuery = async (query) => {
    try {
        //console.log(query)
        let pool = await connectToDatabase();
        let result = await pool.request()
            .query(query);

        //console.log('Query result:', result);
        //console.log('Query result:', result.recordset); // השתמש ב- result.recordset לקבלת ערכי תוצאה
        return result.recordset // s
    } catch (err) {
        console.error('Query failed! Error:', err);
    } finally {
        sql.close();
    }
};


const getQuery = async (table_name, limit, start, sort, whereIsActive = "") => {
    const query = `SELECT * FROM ${table_name} `;
    const result = await executeQuery(query)
    return result;
}

const getByIdQuery = async (table_name, condition) => {
    const query = `SELECT * FROM ${table_name} WHERE ${condition}`;
    const result = await executeQuery(query);
    return result;
};
const getRentalsActive = async () => {
    const query = `SELECT p.Description, c.name,CONVERT(VARCHAR(10), r.timeSrart, 120) AS dateStart, CONVERT(VARCHAR(8), r.timeSrart, 108) AS timeStart, l.city, l.street, l.house_number,c.email,c.phone
    FROM Rent r
    JOIN Product_Copies l ON r.id_copy = l.id_copy
    JOIN Product_Type p ON l.id_Prod = p.id_Prod
    JOIN Clients c ON r.email = c.email
    WHERE r.status = 'True';
    `;
    const result = await executeQuery(query);
    return result;
};
const getRentalsOld = async () => {
    const query = `SELECT p.Description, c.name,CONVERT(VARCHAR(10), r.timeSrart, 120) AS dateStart,
     CONVERT(VARCHAR(8), r.timeSrart, 108) AS timeStart,CONVERT(VARCHAR(10), r.timeEnd, 120) AS dateEnd, CONVERT(VARCHAR(8), r.timeEnd, 108) AS timeEnd,c.email,c.phone,(DATEDIFF(HOUR, r.timeSrart, r.timeEnd)) * p.price as price
    FROM Rent r
    JOIN Product_Copies l ON r.id_copy = l.id_copy
    JOIN Product_Type p ON l.id_Prod = p.id_Prod
    JOIN Clients c ON r.email = c.email
    WHERE r.status = 'False';
    `;
    const result = await executeQuery(query);
    return result;
};
const getRentalsbyEmail = async (email) => {
    const query = `SELECT p.Description as name, CONVERT(VARCHAR(10), r.timeSrart, 120) AS dateStart, CONVERT(VARCHAR(8), r.timeSrart, 108) AS timeStart, l.city, l.street, l.house_number,c.email,c.phone,r.id_rent,p.price,r.timeSrart as date,l.id_copy
    FROM Rent r
    JOIN Product_Copies l ON r.id_copy = l.id_copy
    JOIN Product_Type p ON l.id_Prod = p.id_Prod
    JOIN Clients c ON r.email = c.email
    WHERE r.status = 'True' and c.email =${email}
    `;
    const result = await executeQuery(query);
    return result;
};

const getSumOfRents = async () => {
    const query = `SELECT 
    YEAR(r.timeEnd) AS rental_year,
    MONTH(r.timeEnd) AS rental_month,
    SUM((DATEDIFF(HOUR, r.timeSrart, r.timeEnd)) * p.price) AS monthly_total
FROM 
    Rent r
JOIN 
 Product_Copies l ON r.id_copy = l.id_copy
JOIN
Product_Type p ON l.id_Prod = p.id_Prod
WHERE 
    r.timeSrart >= DATEADD(YEAR, -1, GETDATE())  and r.status='False'
    GROUP BY 
    YEAR(r.timeEnd), 
    MONTH(r.timeEnd)

ORDER BY 
     rental_month;
`

    const result = await executeQuery(query);
    return result;
}
const insertQuery = async (table_name, valuesName, values) => {
    const query = `INSERT INTO [dbo].${table_name}(${valuesName}) VALUES (${values})`
    console.log("elishyov")
    console.log(query);
    const result = await executeQuery(query)
    return result;
}


const deleteQuery = async (table_name, condition) => {
    const query = `DELETE FROM [dbo].${table_name} WHERE ${condition}`;
    const result = await executeQuery(query);
    return result;
}


const updateQuery = async (table_name, updatedData, condition) => {
    let setClause = '';
    for (const key in updatedData) {
        console.log(typeof updatedData[key])
        if (typeof updatedData[key] === 'string') {;
            console.log( updatedData[key])
            console.log("hadasa gjkhjlhk")
            setClause += `${key}='${updatedData[key]}',`;
        }
        else if (typeof updatedData[key] == "Date") {
            console.log("gdjhgfkjhgljh;kj gjkhjlhk")
            // המרת התאריך לפורמט SQL בלי 'T'
            const dateValue = new Date(updatedData[key]);
            // קבלת השעה המקומית
            const localDateValue = new Date(dateValue.getTime() - (dateValue.getTimezoneOffset() * 60000));
            const formattedDate = localDateValue.toISOString().slice(0, 19).replace('T', ' ');
            setClause += `'${formattedDate}',`;
        } else {
            setClause += `${key}=${updatedData[key]},`;
        }
    }
    setClause = setClause.slice(0, -1);

    const query = `UPDATE [dbo].${table_name} SET ${setClause} WHERE ${condition}`;
    const result = await executeQuery(query);
    return result;
}


export {
    getQuery, insertQuery, updateQuery, deleteQuery, getByIdQuery, getRentalsActive, getRentalsbyEmail,getRentalsOld, getSumOfRents
}
