import express from "express";
import { Pcopy } from  "../controller/product_copies.js"
import { readFile, writeFile } from 'node:fs/promises';
const   pcopyRouter = express.Router();
 const pcopyController = new Pcopy();

 
 pcopyRouter.get("/pcopy",pcopyController.getAll )

 pcopyRouter.get("/pcopy/:id_Prod", pcopyController.getById )

 pcopyRouter.get("/pcopyCopy/:id_copy", pcopyController.getByIdCopy )

 pcopyRouter.post("/pcopy",pcopyController.add)

 pcopyRouter.delete("/pcopy/:id_copy", pcopyController.delete);

 pcopyRouter.put("/pcopy/:id_copy", pcopyController.update);



// clientRouter.delete("/:id_number", async (req, res) => {

//     try {
//        let id = req.params.id_number;
//         //  add validate
//         let clients = await readFile('clients.json');
//         clients = JSON.parse(clients);
//         let index = clients.findIndex((s) => id == s.id_number);
//         if (index <0) {
//             res.status(500).send("user not exist");
//         }
//         else {
//             clients.splice(index,1)
//             try {
//                 await writeFile('clients.json', JSON.stringify(clients), "utf-8");
//             }
//             catch (error) {
//                 console.error('there was an error:', error.message);
//                 res.status(500).send(error.message);
//             }
//             console.log('successfully deleted /tmp/hello');
//             res.send({ date: "user deleted in success" });
//         }



//     } catch (error) {
//         console.log('there was an error:', error.message);
//         res.status(500).send(error.message);

//     }


// })


// clientRouter.put("/", async (req, res) => {

//     try {
//         let editClient = req.body;
//         //  add validate
//         let clients = await readFile('clients.json');
//         clients = JSON.parse(clients);
//         let sexist = false;
//         for (let index = 0; index < clients.length; index++) {
//             if (clients[index].id_number == editClient.id_number) {
//                 sexist = true;
//                 for (const key in editClient) {
                    
//                     clients[index][key]  = editClient[key];
                        
//                 }
//                 break;
//             }

//         }
//         if (!sexist) {
//             res.status(500).send("user not  exist");
//         }
//         else {
           
//             try {
//                 await writeFile('clients.json', JSON.stringify(clients), "utf-8");
//             }
//             catch (error) {
//                 console.error('there was an error:', error.message);
//                 res.status(500).send(error.message);
//             }
//             console.log('successfully deleted /tmp/hello');
//             res.send({ date: "user updated in success" });
//         }



//     } catch (error) {
//         console.log('there was an error:', error.message);
//         res.status(500).send(error.message);

//     }


// })


 export { pcopyRouter }


