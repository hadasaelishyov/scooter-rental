import { getProdType, addProdType, deleteProdType, updateProdType, getProdTypeById } from '../service/product_Type.js'; // הוסף את updateProduct_Type

export class ProdType {
    getAll = async (req, res) => {
        try {
            let prodTypes = await getProdType();
            //console.log(prodType)
            res.send(prodTypes);

        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);

        }

    };

    getById = async (req, res) => {
        try {
            const id_prod = req.params.id_Prod;
            let p = await getProdTypeById(id_prod);
            // if (p.length === 0) {
            //     return res.status(404).send("productType not found");
            // }

            res.send(p);

        } catch (error) {
            console.error('There was an error:', error.message);
            res.status(500).send(error.message);
        }
    };

    add = async (req, res) => {

        try {
            let newProdType = req.body; // Corrected variable name
            //console.log(newProdType); // Corrected variable name
            // console.log("**************")
            // add validate
            let prodTypes = await addProdType(newProdType); // Corrected variable name
            res.send(prodTypes);

        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    };


    delete = async (req, res) => {
        try {
            let id_Prod = req.params.id_Prod;
            let prodType = await deleteProdType(id_Prod);
            res.send(id_Prod);
        } catch (error) {
            console.log('there was an error:', error.message);
            res.status(500).send(error.message);

        }
    }

    update = async (req, res) => {
        try {
            const id_Prod = req.params.id_Prod; // נניח שהדוא"ל הוא חלק מהנתונים לעדכון
            const updatedData = req.body; // הנתונים החדשים לעדכון

            const prodType = await updateProdType(id_Prod, updatedData);
            res.send(prodType);
        } catch (error) {
            console.error('there was an error:', error.message);
            res.status(500).send(error.message);
        }
    }
}
