document.addEventListener('DOMContentLoaded', async () => {

    // נתוני דוגמה (החליפי בנתוני ה-API שלך)
    const response = await fetch('http://localhost:3000/rentalsActive');
    const data = await response.json();
    console.log(data);
    // פונקציה לפתיחת חלונית עם פרטי הלקוח

    // פונקציה לסגירת החלונית
    function closeModal() {
        document.getElementById("clientDetailsModal").style.display = 'none';
    }

    // הוספת ההשכרות לטבלה
    const rentalsContainer = document.getElementById('rentalsContainer');
    data.forEach((rental, index) => {
        const row = document.createElement('tr');
        row.className = 'rental-row';
        row.innerHTML = `
        <td>${rental.house_number}</td>
        <td>${rental.street}</td>
        <td>${rental.city}</td>
        <td>${rental.timeStart}</td>
        <td>${rental.dateStart}</td>
        <td>${rental.name}</td>
        <td>${rental.Description}</td>
        <td><button class="details-button" data-index="${index}">פרטי הלקוח</button></td>

        `;
        rentalsContainer.appendChild(row);
    });


    // מאזין לאירוע סגירת החלונית
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    document.querySelectorAll('.details-button').forEach(button => {
        button.addEventListener('click', (event) => {
            const index = event.target.dataset.index;
            openModal(data[index]);
        });
    });

    window.addEventListener('click', function (event) {
        const modal = document.getElementById('clientDetailsModal');
        if (event.target === modal) {
            closeModal();
        }
    });
    const modalBackdrop = document.createElement('div');
    modalBackdrop.classList.add('modal-backdrop');
    document.body.appendChild(modalBackdrop);

    modalBackdrop.addEventListener('click', closeModal);

});
function openModal(client) {
    document.getElementById("clientName").innerText = `שם: ${client.name} `;
    document.getElementById("clientEmail").innerText = `אימייל: ${client.email} `;
    document.getElementById("clientPhone").innerText = `טלפון: ${client.phone} `;
    document.getElementById("clientDetailsModal").style.display = 'block';
}