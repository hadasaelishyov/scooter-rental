document.addEventListener('DOMContentLoaded', async () => {
    // קבלת נתוני השכרות מהשרת
    const response = await fetch('http://localhost:3000/oldRentals');
    const allCusts = await response.json();
    createCustsElements(allCusts);

    // פונקציה להצגת פרטי הלקוח בחלונית
    function openModal(client) {
        document.getElementById("clientName").innerText = `שם: ${client.name}`;
        document.getElementById("clientEmail").innerText = `אימייל: ${client.email}`;
        document.getElementById("clientPhone").innerText = `טלפון: ${client.phone}`;
        document.getElementById("clientDetailsModal").style.display = 'block';
    }

    // פונקציה לסגירת החלונית
    function closeModal() {
        document.getElementById("clientDetailsModal").style.display = 'none';
    }

    // פונקציה להצגת כל ההשכרות בטבלה
    function createCustsElements(data) {
        const rentalsContainer = document.getElementById('rentalsContainer');
        rentalsContainer.innerHTML = '';
        data.forEach((rental, index) => {
            const row = document.createElement('tr');
            row.className = 'rental-row';

            function formatDate(dateString) {
                const date = new Date(dateString);
                const day = String(date.getDate()).padStart(2, '0');
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const year = date.getFullYear();
                return `${day}/${month}/${year}`;
            }

            row.innerHTML = `
                <td>${rental.price}</td>
                <td>${rental.timeEnd}</td>
                <td>${formatDate(rental.dateEnd)}</td>
                <td>${rental.timeStart}</td>
                <td>${formatDate(rental.dateStart)}</td>
                <td>${rental.name}</td>
                <td>${rental.Description}</td>
                <td><button class="details-button" data-index="${index}">פרטי הלקוח</button></td>
            `;
            rentalsContainer.appendChild(row);
        });

        document.querySelectorAll('.details-button').forEach(button => {
            button.addEventListener('click', (event) => {
                const index = event.target.dataset.index;
                openModal(data[index]);
            });
        });
    }

    // פונקציה לסינון השכרות לפי יום, חודש, שנה ומייל
    function filterCusts(email, day, month, year) {
        let filteredCusts = allCusts;

        if (day) {
            filteredCusts = filteredCusts.filter(cust => cust.dateStart.split("-")[2].includes(day));   
        }
        if (month) {
            filteredCusts = filteredCusts.filter(cust => cust.dateStart.split("-")[1].includes(month));
        }
        if (year) {
            filteredCusts = filteredCusts.filter(cust => cust.dateStart.split("-")[0].includes(year));
        }
        if (email) {
            filteredCusts = filteredCusts.filter(cust => cust.email.toLowerCase().includes(email.toLowerCase()));
        }

        if (filteredCusts.length > 0) {
            createCustsElements(filteredCusts);
        } else {
            document.getElementById('rentalsContainer').innerHTML = `<p id="text_not_found">לא נמצאו עותקים בתאריך המבוקש או לפי המייל</p>`;
        }
    }

    // איחוד מאזינים לשדות החיפוש
    const daySearchInput = document.getElementById('day-search');
    const emailSearchInput = document.getElementById('email-search');
    const monthSearchInput = document.getElementById('month-search');
    const yearSearchInput = document.getElementById('year-search');

    function handleSearchInput() {
        const day = daySearchInput.value;
        const email = emailSearchInput.value;
        const month = monthSearchInput.value;
        const year = yearSearchInput.value;

        if (day === '' && email === '' && month === '' && year === '') {
            createCustsElements(allCusts);
        } else {
            filterCusts(email, day, month, year);
        }
    }

    [daySearchInput, emailSearchInput, monthSearchInput, yearSearchInput].forEach(input => {
        input.addEventListener('input', handleSearchInput);
    });

    // מאזין לסגירת החלונית כשנלחץ מחוץ לה
    window.addEventListener('click', function (event) {
        if (event.target === document.getElementById('clientDetailsModal')) {
            closeModal();
        }
    });

    // מאזין לכפתור סגירת החלונית
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
});
