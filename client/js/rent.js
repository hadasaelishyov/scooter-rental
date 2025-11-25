
document.addEventListener('DOMContentLoaded', async () => {
    let token = localStorage.getItem('token')
    let decoded
    console.log(token);
    if (token) {
        decoded = JSON.parse(atob(token.split('.')[1]));
        console.log(decoded.email);
    }
    else {
        console.log('no token');
    }
    const orderForm = document.getElementById('order-form');
    const cardListContainer = document.getElementById('cardListContainer');


    // הוספת אלמנט ה-select בצורה דינאמית
    const creditCardSelect = document.createElement('button');
    creditCardSelect.id = 'credit-card-select';
    creditCardSelect.textContent = "בחר כרטיס אשראי השמור במערכת"


    cardListContainer.appendChild(creditCardSelect); // הכנס את ה-select לפני שדות הכרטיסים
    document.getElementById('credit-card-select').addEventListener('click', async () => {
        const existingModal = document.querySelector(".success-modal");
        if (existingModal) {
            existingModal.remove();
        }
        const response = await fetch(`http://localhost:3000/creditCardEmail/${decoded.email}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        const creditCards = await response.json();
        if (creditCards.length === 0) {
            const successModal = document.createElement('div');
            successModal.classList.add('success-modal');
            successModal.innerHTML = `
                    <div class="success-container">
                    <span class="close-btn" id="close-popup2">&times;</span>
                        <h3>לא נמצאו כרטיסי אשראי </h3>
                        <h3>השמורים במערכת על שמך</h3>
                        <button id="view-receipt-btn">אישור</button>
                    </div>
                `;
            document.body.appendChild(successModal);
            document.getElementById("view-receipt-btn").addEventListener('click', () => {
                let modal = document.querySelector(".success-modal");
                modal.style.display = 'none';

            });
            document.getElementById("close-popup2").addEventListener('click', () => {
                let modal = document.querySelector(".success-modal");
                modal.style.display = 'none';

            });
        } else {


            const successModal = document.createElement('div');
            successModal.classList.add('success-modal');
            successModal.innerHTML = `
                    <div class="success-container">
                    <span class="close-btn" id="close-popup2">&times;</span>
                        <h2>:בחר באחד מהכרטיסים הבאים</h2>
                    </div>
                `;
            document.body.appendChild(successModal);

            let creditCardSelect = document.querySelector(".success-container");
            creditCards.forEach(async (card, index) => {
                const response = await fetch(`http://localhost:3000/decryption/${encodeURIComponent(card.num_credit_card)}`, {
                    method: 'GET', // שנה ל-POST אם זה נחוץ
                    headers: {
                        'Authorization': `Bearer ${token}`, // הכנס את הטוקן שלך כאן
                        'Content-Type': 'application/json'
                    }
                });
                const rendecryptiontProd = await response.text();
                const last4Digits = rendecryptiontProd.substring(rendecryptiontProd.length - 4);  // קוטע את 4 הספרות האחרונות
                const cardDiv = document.createElement("div");
                cardDiv.className = "card-option";
                cardDiv.innerText = `**** **** **** ${last4Digits}`;

                // קליק על כרטיס ממלא את השדות
                cardDiv.addEventListener("click", () => {
                    let modal = document.querySelector(".success-modal");
                    modal.style.display = 'none';
                    fillCardDetails(creditCards, index, rendecryptiontProd)
                });
                creditCardSelect.appendChild(cardDiv);
                document.getElementById("close-popup2").addEventListener('click', () => {
                    let modal = document.querySelector(".success-modal");
                    modal.style.display = 'none';

                });
            });
        }

    });

    function fillCardDetails(creditCards, index, rendecryptiontProd) {
        document.getElementById('credit-card-number').value = rendecryptiontProd; // לא ישמר
        document.getElementById('expiration-date').value = creditCards[index].tokef; // לא ישמר
        document.getElementById('cvv').value = creditCards[index].cvv; // לא ישמר
        document.getElementById('id-number').value = creditCards[index].id_client; // לא ישמר
    }

    // מאזינים על שדות הקלט
    document.getElementById("credit-card-number").addEventListener("input", function (e) {
        let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
        value = value.match(/.{1,4}/g)?.join(' ') || value; // Group by 4 digits
        e.target.value = value;
    });

    document.getElementById("expiration-date").addEventListener("input", function (e) {
        let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
        if (value.length >= 3) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    });

    document.getElementById("id-number").addEventListener("input", function (e) {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 9); // Allow only 9 digits
    });

    document.getElementById('cvv').addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, ''); // הסרת כל מה שאינו מספר
        if (value.length > 3) value = value.slice(0, 3); // הגבלה ל-3 ספרות
        e.target.value = value;
    });


    orderForm.addEventListener('submit', async (event) => {
        event.preventDefault(); // למנוע רענון דף

        // קבלת ערכי השדות
        let creditCardNumber = document.getElementById('credit-card-number').value; // לא ישמר
        let expirationDate = document.getElementById('expiration-date').value; // לא ישמר
        let cvv = document.getElementById('cvv').value; // לא ישמר
        const idNumber = document.getElementById('id-number').value; // לא ישמר
        if (isValid(creditCardNumber, expirationDate, cvv, idNumber)) {
            // קבלת ה-id_copy מה-URL
            const urlParams = new URLSearchParams(window.location.search);
            const id_copy = urlParams.get('id_copy');

            const selectedCardId = creditCardSelect.value;
            console.log("מספר כרטיס אשראי ", creditCardSelect);
            if (selectedCardId) {
                // אם נבחר כרטיס קיים, קבל את הפרטים שלו
                const selectedCardResponse = await fetch(`http://localhost:3000/creditCard/${selectedCardId}`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`, // הכנס את הטוקן שלך כאן
                        'Content-Type': 'application/json'
                    }
                });

                const selectedCard = await selectedCardResponse.json();
                console.log(selectedCard)
                creditCardNumber = selectedCard[0].num_credit_card;
                expirationDate = selectedCard[0].tokef;
                cvv = selectedCard[0].cvv; // או לא לשמור את ה-cvv
            }
            else {
                // אם לא נבחר כרטיס קיים, קח את הפרטים מהשדות
                creditCardNumber = document.getElementById('credit-card-number').value; // לא ישמר
                expirationDate = document.getElementById('expiration-date').value; // לא ישמר
                cvv = document.getElementById('cvv').value; // לא ישמר
            }

            const response = await fetch('http://localhost:3000/rent');
            const rentProd = await response.json();
            let max2 = 1;
            rentProd.forEach(product => {
                if (product.id_rent > max2)
                    max2 = product.id_rent;
            });

            // יצירת האובייקט שישלח לשרת (בלי פרטי האשראי ותעודת הזהות)
            const orderData = {
                id_rent: max2 + 1,
                email: `${decoded.email}`, // דוא"ל ברירת מחדל
                id_copy: id_copy,
                status: 1,
                timeSrart: new Date(),
                timeEnd: new Date()
            };

            // שליחה לשרת
            try {
                const response = await fetch('http://localhost:3000/rent', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(orderData)
                });

                if (response.ok) {
                    const modal = document.getElementById('successModal');
                    modal.style.display = 'flex';
                    document.addEventListener('keydown', handleKeyDown);
                    // window.location.href = 'korkinet.html'; // מעבר לעמוד הוספת מוצר
                    function handleKeyDown(event) {
                        if (event.key === 'Enter') {
                            window.location.href = 'korkinet.html'; // החלף את ה-URL לדף הרצוי
                        }
                    }
                } else {
                    alert('שגיאה בהזמנה. נסה שוב מאוחר יותר.'); // הודעת שגיאה
                }
            } catch (error) {
                console.error('Error:', error);
                alert('שגיאה בהזמנה. אנא נסה שנית.'); // הודעת שגיאה במקרה של בעיה בשירות
            }
            let close_button = document.querySelector(".close-button");
            close_button.addEventListener('click', () => {
                window.location.href = 'korkinet.html'; // החלף את ה-URL לדף הרצוי

            })


            let remember = document.getElementById("keep");
            console.log(remember)
            if (remember.checked == true) {
                const response = await fetch(`http://localhost:3000/creditCard`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`, 
                        'Content-Type': 'application/json'
                    }
                });

                const credits = await response.json();
                console.log(credits);
                let flag = true;
                for (const card of credits) {
                    const response = await fetch(`http://localhost:3000/decryption/${encodeURIComponent(card.num_credit_card)}`, {
                        method: 'GET',
                        headers: {
                            'Authorization': `Bearer ${token}`, 
                            'Content-Type': 'application/json'
                        }
                    });

                    const rendecryptiontProd = await response.text();
                    if (rendecryptiontProd === creditCardNumber)
                        flag = false;
                } console.log(flag);
                if (flag === true) {
                    const creditData = {
                        email: decoded.email,
                        num_credit_card: creditCardNumber,
                        tokef: expirationDate,
                        cvv: cvv,
                        id_client: idNumber
                    };

                    try {
                        const response = await fetch('http://localhost:3000/creditCard', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`, 
                            },
                            body: JSON.stringify(creditData)
                        });

                        if (response.ok) {
                            // alert('ההזמנה בוצעה בהצלחה!'); // הודעת הצלחה
                        } else {
                            alert('שגיאה בהזמנה. נסה שוב מאוחר יותר.'); // הודעת שגיאה
                        }
                    } catch (error) {
                        console.error('Error:', error);
                        alert('שגיאה בהזמנה. אנא נסה שנית.'); // הודעת שגיאה במקרה של בעיה בשירות
                    }
                }
            }

            //שנוי סטטוס העותק ללקיחה
            const response1 = await fetch(`http://localhost:3000/pcopyCopy/${id_copy}`, {
                method: 'GET'
            });
            let copy1 = await response1.json(); // מקבל את הנתונים
            console.log(copy1[0]);
            copy1[0].status = 0;
            console.log(copy1.status);
            const response2 = await fetch(`http://localhost:3000/pcopy/${id_copy}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(copy1[0]),
            });
            if (response2.ok) {
                // עדכון התבצע בהצלחה, מרעננים את הדף
                console.log("ok");
                // window.location.reload();
            } else {
                console.error('Failed to update product type');
            }
        }
    });
    function isValid(creditCardNumber, expirationDate, cvv, idNumber) {
        //בדיקת תקינות מספר האשראי
        creditCardNumber = creditCardNumber.replace(/\D/g, ""); // מסיר כל תו שאינו מספר

        let sum = 0;
        let shouldDouble = false;
        for (let i = creditCardNumber.length - 1; i >= 0; i--) {
            let digit = parseInt(creditCardNumber[i]);
            if (shouldDouble) {
                digit *= 2;
                if (digit > 9) digit -= 9;
            }
            sum += digit;
            shouldDouble = !shouldDouble;
        }
        if (!(sum % 10 === 0)) {
            alert('מספר כרטיס אשראי לא תקין.');
            return false;

        }
        // בדיקת תוקף הכרטיס (MM/YY)
        const [month, year] = expirationDate.split('/').map(Number);
        if (!month || !year || month < 1 || month > 12) {
            alert('תוקף כרטיס לא תקין.');
            return false
        }
        const currentDate = new Date();
        const expiryDate = new Date(`20${year}`, month - 1);
        if (expiryDate < currentDate) {
            alert('תוקף כרטיס לא תקין.');
            return false;
        }
        // בדיקת CVV (3 ספרות)
        if (!/^[0-9]{3}$/.test(cvv)) {
            alert('קוד CVV לא תקין.');
            return false;
        }
        id = idNumber.padStart(9, '0');
        let sum2 = 0;
        for (let i = 0; i < 9; i++) {
            let num = parseInt(id[i]) * ((i % 2) + 1);
            if (num > 9) num -= 9;
            sum2 += num;
        }
        if (sum2 % 10 !== 0) {
            alert('מספר תעודת זהות לא תקין.');
            return false
        }

        return true;

    }

    // פונקציה להצגת הכרטיסים בצד הדף
    // const cardListContainer = document.getElementById("cardListContainer");
    // cardListContainer.innerHTML = '';

    // creditCards.forEach((card, index) => {
    //     const cardDiv = document.createElement("div");
    //     cardDiv.className = "card-option";
    //     cardDiv.innerText = `כרטיס המסתיים ב- ${card.last4}`;

    //     // קליק על כרטיס ממלא את השדות
    //     cardDiv.addEventListener("click", () => fillCardDetails(index));
    //     cardListContainer.appendChild(cardDiv);
    // });
});
