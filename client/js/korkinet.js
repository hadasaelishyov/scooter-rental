/* korkinet.js */
document.addEventListener('DOMContentLoaded', async () => {
    const header = document.querySelector('header'); // יימצא את האלמנט header

    let iscManager = false;
    let token = localStorage.getItem('token');

    try {
        const response = await fetch('http://localhost:3000/validate-token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ token })
        });
        const data = await response.json();
        iscManager = data.isValid;
    } catch (error) {
        console.log(error)
        console.error('Error:', error);
    }

    console.log(token);
    if (token === null)
        iscManager = false;
    if (iscManager) {
        // יצירת הכפתור להוספת מוצר חדש
        const newProductButton = document.createElement('button');
        newProductButton.innerHTML = 'הוסף מוצר חדש   <i class="fas fa-plus"></i>'; // הוספת אייקון פלוס לכפתור
        newProductButton.classList.add('new-product-btn');

        // הוספת מאזין לאירוע לחיצה
        newProductButton.addEventListener('click', () => {
            window.location.href = 'addProdType.html'; // מעבר לעמוד הוספת מוצר
        });

        // הוספת הכפתור לדף ליד הכותרת בצד ימין
        header.appendChild(newProductButton);
    }
    else {
        const newProductButton = document.createElement('button');
        newProductButton.innerHTML = 'החזרת מוצר מושכר   <i class="fas fa-plus"></i>'; // הוספת אייקון פלוס לכפתור
        newProductButton.classList.add('new-product-btn');

        // הוספת מאזין לאירוע לחיצה
        newProductButton.addEventListener('click', () => {
            let token = localStorage.getItem('token');
            if (token === null) {
                const successModal = document.createElement('div');
                successModal.classList.add('success-modal');
                successModal.innerHTML = `
                    <div class="success-container">
                    <span class="close-btn" id="close-popup2">&times;</span>
                        <h2>עליך להתחבר למערכת, אם ברצונך להחזיר מוצר.</h2>
                        <button id="view-receipt-btn">להתחברות</button>
                    </div>
                `;
                document.body.appendChild(successModal);
                document.getElementById("view-receipt-btn").addEventListener('click', () => {
                    showLoginPopup(); // מציג את הפופ-אפ של ההתחברות
                    localStorage.removeItem('token'); // מסיר את ה-token הישן
                });
                document.getElementById("close-popup2").addEventListener('click', () => {
                    document.querySelector(".success-modal").style.display = "none";
                });
            }
            else {
                // כאן נשלח את ה-id_copy לדף ההזמנה
                window.location.href = 'returnProduct.html'; // מעבר לעמוד הוספת מוצר
            }
        });


        // הוספת הכפתור לדף ליד הכותרת בצד ימין
        header.appendChild(newProductButton);
    }
    header.style.display = 'flex';
    header.style.justifyContent = 'space-between';
    header.style.alignItems = 'center';
    const container = document.querySelector('.picture-container');
    const sortSelect = document.getElementById('sort-by');
    const filterSelect = document.getElementById('filter-by'); // תפריט סינון
    let data = []; // משתנה לשמירת הנתונים שהגיעו מהשרת


    try {
        const response = await fetch('http://localhost:3000/prodType');
        const data = await response.json();

        const createScooterElements = async (scooters) => {
            container.innerHTML = '';
            for (const item of scooters) {
                const scooterDiv = document.createElement('div');
                scooterDiv.classList.add('scooter-item');
                let deleteIcon, button;
                if (iscManager) {
                    deleteIcon = document.createElement('div');
                    deleteIcon.classList.add('delete-icon');
                    deleteIcon.textContent = '🗑️'; // או ניתן להשתמש באייקון אחר
                    deleteIcon.onclick = () => openDeleteDialog(item.id_Prod); // העברת מזהה המוצר
                    button = document.createElement('button');
                    button.id = `${item.id_Prod}`;
                    button.className = "buttonUpdate";
                    button.textContent = "עדכן מחיר";
                }
                const img = document.createElement('img');
                img.src = `../images/${item.picture}`;
                img.alt = item.Description;
                const infoDiv = document.createElement('div');
                infoDiv.classList.add('scooter-info');
                let count = 0;
                const response = await fetch(`http://localhost:3000/pcopy/${item.id_Prod}`);
                const data = await response.json();
                if (data.length !== 0) {
                    data.forEach(item => {
                        if (item.status === true)
                            count++;
                    });
                }
                infoDiv.innerHTML = `
                    <p><strong>תיאור:</strong> ${item.Description}</p>
                    <p><strong>כמות במלאי:</strong> ${item.Quantity_in_stock}</p>
                    <p><strong>כמות פנויים להשכרה:</strong> ${count}</p>
                    <p><strong>מחיר:</strong> ${item.price ? item.price : 'לא זמין'} ש"ח</p> <!-- טיפול במקרה של מחיר לא זמין -->
                `;
                if (iscManager)
                    scooterDiv.appendChild(deleteIcon); // הוספת אייקון הפח
                scooterDiv.appendChild(img);
                scooterDiv.appendChild(infoDiv);
                container.appendChild(scooterDiv);
                if (iscManager)
                    scooterDiv.appendChild(button);

                img.addEventListener('click', () => {
                    window.location.href = `scooter_copies.html?scooterId=${item.id_Prod}`;
                });
            };
        };

        createScooterElements(data);

        sortSelect.addEventListener('change', (event) => {
            const sortValue = event.target.value;
            let sortedData;

            if (sortValue === 'low-to-high') {
                sortedData = data.sort((a, b) => a.price - b.price);
            } else if (sortValue === 'high-to-low') {
                sortedData = data.sort((a, b) => b.price - a.price);
            } else {
                sortedData = data; // ברירת מחדל
            }

            createScooterElements(sortedData);
        });
        filterSelect.addEventListener('change', (event) => {
            const filterValue = event.target.value;
            let filteredData;

            if (filterValue === 'bicycle') {
                filteredData = data.filter(item => item.prod_type.replace(/\s+/g, '') === 'אופניים');
            } else if (filterValue === 'scooter') {
                filteredData = data.filter(item => item.prod_type.replace(/\s+/g, '') === 'קורקינט');
            } else if (filterValue === 'other') {
                filteredData = data.filter(item => item.prod_type.replace(/\s+/g, '') === 'אחר');
            } else {
                filteredData = data; // הצג הכל
            }

            createScooterElements(filteredData);
        });

    } catch (error) {
        console.error('Error fetching data:', error);
    }

    // Get modal element
    const modal = document.getElementById("updateModal");
    // Get close button
    const closeBtn = document.querySelector(".close");
    // Get save button
    const savePriceBtn = document.getElementById("savePriceBtn");
    // Variable to hold current scooter ID
    let currentScooterId = null;

    // // When update button is clicked
    // document.querySelectorAll('.buttonUpdate').forEach(button => {
    //     button.addEventListener('click', function () {
    //         currentScooterId = this.getAttribute('id'); // Save scooter ID
    //         modal.style.display = "block"; // Show modal
    //     });
    // });
    document.addEventListener('click', function (event) {
        // בודקים אם הלחיצה הייתה על כפתור עם המחלקה 'buttonUpdate'
        if (event.target && event.target.classList.contains('buttonUpdate')) {
            currentScooterId = event.target.getAttribute('id'); // Save scooter ID
            modal.style.display = "block"; // Show modal
        }
    });

    // When the close button is clicked
    closeBtn.onclick = function () {
        modal.style.display = "none"; // Hide modal
    };

    // When the save button is clicked
    savePriceBtn.onclick = async function () {
        const newPrice = document.getElementById("newPrice").value;
        if (newPrice) {

            const response = await fetch(`http://localhost:3000/prodType/${currentScooterId}`, {
                method: 'GET'
            });
            const scooter2 = await response.json(); // מקבל את הנתונים
            scooter2[0].price = newPrice;
            console.log(scooter2[0]);
            const response2 = await fetch(`http://localhost:3000/prodType/${currentScooterId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(scooter2[0]),
            });
            if (response2.ok) {
                // עדכון התבצע בהצלחה, מרעננים את הדף
                window.location.reload();
            } else {
                console.error('Failed to update product type');
            }
            // Here you can add the logic to send the updated price to your server
            modal.style.display = "none"; // Hide modal after saving
        }
    };

    // When the user clicks outside of the modal, close it
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
        const dialog = document.getElementById("delete-dialog");
        // אם המשתמש לוחץ מחוץ לחלונית התוכן, נסגור את החלונית
        if (event.target === dialog) {
            closeDeleteDialog();
        }

    };
    let currentScooterId2 = null; // משתנה לשמירת מזהה הקורקינט למחיקה

    function openDeleteDialog(id) {
        currentScooterId2 = id; // שמירת מזהה הקורקינט
        document.getElementById("delete-dialog").style.display = "block";
    }
    document.getElementById("close-dialog").addEventListener('click', closeDeleteDialog);
    document.getElementById("confirm-delete").addEventListener('click', confirmDelete);
    document.getElementById("cancel-delete").addEventListener('click', closeDeleteDialog);
    function closeDeleteDialog() {
        document.getElementById("delete-dialog").style.display = "none";
    }

    async function confirmDelete() {
        const response = await fetch(`http://localhost:3000/prodType/${currentScooterId2}`, {
            method: 'DELETE',
        });
        if (response.ok) {
            // עדכון התבצע בהצלחה, מרעננים את הדף
            window.location.reload();
        } else {
            console.error('Failed to update product type');
        }
        closeDeleteDialog();
    }

});

