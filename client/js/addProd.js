
document.addEventListener('DOMContentLoaded', async () => {
    const productHTML = document.querySelector('#product');
    const form = document.querySelector("#form")


    products = ["אופניים", "קורקינט", "אחר"];

    let productOptions = document.createElement('option');
    products.forEach(product => {
        productOptions = document.createElement('option');
        productOptions.value = product;
        productOptions.text = product;
        productHTML.appendChild(productOptions);
    });
    document.getElementById('uploadForm').addEventListener('submit', async function (event) {
        event.preventDefault(); // מניעת רענון הדף
        document.querySelector("button").textContent = "מעלה...";
        document.querySelector("button").disabled = true;
    
        const formData = new FormData();
        const description = document.getElementById('description').value;
        const product = document.getElementById('product').value;
        const price = document.getElementById('price').value;
        const quantity = document.getElementById('quantity').value;
        const image = document.getElementById('image').files[0]; // קבלת הקובץ

        formData.append('description', description);
        formData.append('price', price);
        formData.append('product', product);
        formData.append('quantity', quantity);

        formData.append('image', image);
        let result;
        try {
            const response = await fetch('http://localhost:3000/upload', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                result = await response.json();
            } else {
                console.log('Failed to upload data');
            }
        } catch (error) {
            console.error('Error:', error);
        }
        const response = await fetch('http://localhost:3000/prodType');
        const productsTypes = await response.json();
        let max = 0;
        productsTypes.forEach(product => {
            if (product.id_Prod > max)
                max = product.id_Prod
        });
        const response2 = await fetch('http://localhost:3000/pcopy');
        const productscCopies = await response2.json();
        let max2 = 0;
        productscCopies.forEach(product => {
            if (product.id_copy > max2)
                max2 = product.id_copy;
        });
        let newProdCopy = {
            id_copy: 0,
            id_Prod: max + 1,
            city: "בני ברק",
            street: "אהרונוביץ",
            status: 1,
            house_number: "31"
        };


        const newProdType = {
            prod_type: result.product,
            id_Prod: max + 1,
            Description: result.description,
            price: parseFloat(result.price),
            Quantity_in_stock: parseInt(result.quantity),
            picture: result.image,
        }
        const addproduct = await fetch('http://localhost:3000/prodType', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newProdType),
        });
        for (let i = 0; i < parseInt(result.quantity); i++) {
            console.log(i);
            newProdCopy.id_copy = max2 + 1;
            const addproductCopy = await fetch('http://localhost:3000/pcopy', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newProdCopy),
            });
            max2 = max2 + 1;
        }

        document.querySelector("button").textContent = "הצלחה!";
        setTimeout(() => {
            window.location.href = 'korkinet.html';
        }, 500);    });

});