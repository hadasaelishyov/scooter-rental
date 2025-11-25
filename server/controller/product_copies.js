import { getPcopys, addPcopys, deletePcopy, updatePcopy, getPcopysById ,getPcopysByIdCopy} from '../service/product_copies.js'; // הוסף את updateClient

export class Pcopy {
    getAll = async (req, res) => {
        try {
            let pcopys = await getPcopys();
            //console.log(clients)
            res.send(pcopys);

        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);

        }

    };

    getById = async (req, res) => {
        try {
            const id_Prod = req.params.id_Prod;
            let p = await getPcopysById(id_Prod);

            res.send(p);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };

    getByIdCopy = async (req, res) => {
        try {
            const id_copy = req.params.id_copy;
            let p = await getPcopysByIdCopy(id_copy);

            res.send(p);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };

    add = async (req, res) => {

        try {
            let newPcopy = req.body;
            console.log("666666666666")
            console.log(newPcopy)// Corrected variable name
            let pcopys = await addPcopys(newPcopy); // Corrected variable name
            console.log("hadasa")
            console.log(pcopys)
            res.send(pcopys);


        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    };

    delete = async (req, res) => {
        try {
            let id_copy = req.params.id_copy;
            let pcopy = await deletePcopy(id_copy);
            res.send(pcopy);
        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    }

    update = async (req, res) => {
        try {
            const id_copy = req.params.id_copy; // נניח שהדוא"ל הוא חלק מהנתונים לעדכון
            const updatedData = req.body; // הנתונים החדשים לעדכון
            const pcopy = await updatePcopy(id_copy, updatedData);
            res.send(pcopy);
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
