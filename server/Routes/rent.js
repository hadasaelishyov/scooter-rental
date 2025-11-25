import express from "express";
import { Rent } from  "../controller/rent.js"
import { verifyToken } from "../middleware/outh.js";
import { readFile, writeFile } from 'node:fs/promises';
const rentRouter = express.Router();
 const rentController = new Rent();
 
 rentRouter.get("/rent",rentController.getAll )

 rentRouter.get("/rentalsActive",rentController.getrentalsActive )

 rentRouter.get("/oldRentals",rentController.getrentalsOld )

 rentRouter.get("/rentSum",rentController.getSum )


 rentRouter.get("/rent/:id_rent",rentController.getById )

 rentRouter.get("/rentEmail/:email",rentController.getByEmail )

 rentRouter.post("/rent",rentController.add)

 rentRouter.delete("/rent/:id_rent", rentController.delete);

 rentRouter.put("/rent/:id_rent",verifyToken, rentController.update);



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


 export { rentRouter }


