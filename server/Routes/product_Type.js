import express from "express";
import { ProdType } from "../controller/product_Type.js"
const prodTypeRouter = express.Router();
const prodTypeController = new ProdType();

prodTypeRouter.get("/prodType", prodTypeController.getAll)

prodTypeRouter.get("/prodType/:id_Prod", prodTypeController.getById)

prodTypeRouter.post("/prodType", prodTypeController.add)

prodTypeRouter.delete("/prodType/:id_Prod", prodTypeController.delete);

prodTypeRouter.put("/prodType/:id_Prod", prodTypeController.update);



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


export { prodTypeRouter }


