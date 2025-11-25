import { getRents, addRents, deleteRent, updateRent, getRentById, getactiverent, getRentByEmail, getSumOfRent,getoldrent } from '../service/rent.js'; // הוסף את updateClient

export class Rent {
    getAll = async (req, res) => {
        try {
            let rents = await getRents();
            //console.log(rents)
            res.send(rents);

        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);

        }

    };
    getrentalsActive = async (req, res) => {
        try {
            let rents = await getactiverent();
            //console.log(rents)
            res.send(rents);

        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);

        }

    };
    getrentalsOld = async (req, res) => {
        try {
            let rents = await getoldrent();
            //console.log(rents)
            res.send(rents);

        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);

        }

    };
    getById = async (req, res) => {
        try {
            const id_rent = req.params.id_rent;
            let r = await getRentById(id_rent);
            if (r.length === 0) {
                return res.status(404).send("rent not found");
            }

            res.send(r);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };
    getSum = async (req, res) => {
        try {
            let r = await getSumOfRent();

            res.send(r);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };

    getByEmail = async (req, res) => {
        try {
            const id_rent = req.params.email;
            let r = await getRentByEmail(id_rent);

            res.send(r);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };

    add = async (req, res) => {

        try {
            let newRent = req.body; // Corrected variable name
            // console.log("**************")
            //console.log(newRent); // Corrected variable name
            // console.log("**************")
            // add validate
            let rents = await addRents(newRent); // Corrected variable name
            //console.log(rents);
            res.send(rents);

        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    };


    delete = async (req, res) => {
        try {
            let id_rent = req.params.id_rent;
            let rent = await deleteRent(id_rent);
            res.send(id_rent);
        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    }

    update = async (req, res) => {
        try {
            const id_rent = req.params.id_rent; // נניח שהדוא"ל הוא חלק מהנתונים לעדכון
            const updatedData = req.body; // הנתונים החדשים לעדכון
            const rent = await updateRent(id_rent, updatedData);
            res.send(rent);
        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);
        }
    }
}




//     delete = async (req, res) => {

//         try {
//             let id = req.params.id_client;
//             let clients = await readFile('client.json');
//             clients = JSON.parse(clients);
//             let index = clients.findIndex((s) => id == s.id_client);
//             if (index < 0) {
//                 res.status(500).send("client  not exist");
//             }
//             else {
//                 clients.splice(index, 1)
//                 console.log(clients)
//                 try {
//                     await writeFile('client.json', JSON.stringify(clients), "utf-8");
//                     res.send("client deleted in success");

//                 }
//                 catch (error) {
//                     console.error('there was an error:', error.message);
//                     res.status(500).send(error.message);
//                 }
//                 console.log('successfully deleted');
//             }



//         } catch (error) {
//             console.log('there was an error:', error.message);
//             res.status(500).send(error.message);

//         }

//     }
//     put = async (req, res) => {

//         try {
//             let editClient = req.body;
//             console.log(editClient)
//             if (validate(editClient)) {
//                 let clients = await readFile('client.json');
//                 clients = JSON.parse(clients);
//                 let sexist = false;
//                 for (let index = 0; index < clients.length; index++) {
//                     if (clients[index].id_client == editClient.id_client) {
//                         sexist = true;
//                         for (const key in editClient) {

//                             clients[index][key] = editClient[key];

//                         }
//                         break;
//                     }

//                 }
//                 if (!sexist) {
//                     res.status(500).send("client not  exist");
//                 }
//                 else {

//                     try {
//                         await writeFile('client.json', JSON.stringify(clients), "utf-8");
//                     }
//                     catch (error) {
//                         console.error('there was an error:', error.message);
//                         res.status(500).send(error.message);
//                     }
//                     console.log('successfully deleted');
//                     res.send("client updated in success");
//                 }


//             }
//             else
//                 res.send("your input was worng");
//         } catch (error) {
//             console.log('there was an error:', error.message);
//             res.status(500).send(error.message);

//         }

//     }

// }
// function validate(client) {
//     let num = parseInt(client.id_client);
//     if (num.toString() !== client.id_client) {
//         return false;


//     }

//     if (client.status !== "true" && client.status !== "false")
//         return false;

//     let users2 = await readFile('user.json');
//     users2 = JSON.parse(users2);

//     let index = users.findIndex((s) => client.id_user == s.ID);

//     if (index < 0) {
//         return false;
//     }
//     return true;
// }
