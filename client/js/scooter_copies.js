
// קבלת ה-id של הקורקינט מה-URL
document.addEventListener('DOMContentLoaded', async () => {
    let iscManager = false;
    let token = localStorage.getItem('token');
    let currentCopy;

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
    const urlParams = new URLSearchParams(window.location.search);
    const scooterId = urlParams.get('scooterId');
    const res = await fetch(`http://localhost:3000/prodType/${scooterId}`);
    let allTypes = await res.json(); // שמירת כל העותקים במשתנה
    let des = allTypes[0].Description;
    title = document.querySelector("#title");
    title.textContent = `עותקים של ${des}`
    // פונקציה ליצירת אלמנטים של עותקים

    const createCopiesElements = (copies) => {
        let count = 0;
        const container = document.getElementById('copies-container');
        container.innerHTML = ''; // ניקוי תצוגה קודמת

        copies.forEach(copy => {
            if (copy.status === true) {
                count++;
                const copyDiv = document.createElement('div');
                copyDiv.classList.add('copy-item');


                const locationInfo = document.createElement('p');
                locationInfo.classList.add('address'); // הוספת מחלקת עיצוב לכתובת
                locationInfo.innerHTML = `<strong>עיר:</strong> ${copy.city}, <strong>רחוב:</strong> ${copy.street}, <strong>מספר בית:</strong> ${copy.house_number}, <strong> מספר עותק:</strong> ${copy.id_copy}`;
                const buttonDiv = document.createElement('div');
                buttonDiv.classList.add('left-buttons');
                const googleMapsButton = document.createElement('button');
                googleMapsButton.textContent = 'הצג במפות גוגל';
                googleMapsButton.addEventListener('click', () => {
                    address = `${copy.street} ,${copy.city}`
                    const formattedAddress = encodeURIComponent(address);
                    console.log(`Opening Google Maps for address: ${formattedAddress}`);
                    window.open(`https://www.google.com/maps/search/?api=1&query=${formattedAddress}`, '_blank');
                });
                buttonDiv.appendChild(googleMapsButton);
                if (iscManager) {

                    const changeLocationButton = document.createElement('button');
                    changeLocationButton.textContent = 'שנה מיקום';
                    changeLocationButton.addEventListener('click', () => {
                        // פתח את ה-iframe
                        async function getCoordinates(address) {
                            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`, {
                                headers: {
                                    'User-Agent': 'hadasa/1.0 (h0548449206@gmail.com)'
                                }
                            });
                            const data = await response.json();
                            if (data.length > 0) {
                                return {
                                    lat: data[0].lat,
                                    lon: data[0].lon
                                };
                            } else {
                                throw new Error('כתובת לא נמצאה');
                            }
                        }

                        // דוגמה לשימוש בפונקציה
                        let address = `${copy.street} ${copy.house_number}, ${copy.city}`;
                        if (copy.city === "עיר לא נמצאה") {
                            address = `ירושלים`;
                        } else
                            if (copy.street === "רחוב לא נמצא") {
                                address = `${copy.city}`;
                            }
                            else
                                if (copy.house_number === "מספר לא נמצא") {

                                    address = `${copy.street}, ${copy.city}`;
                                }
                        getCoordinates(address)
                            .then(coords => {
                                console.log(`קואורדינטות: ${coords.lat}, ${coords.lon}`);
                                openMapOverlay(coords.lat, coords.lon, copy);
                                // כאן את יכולה להשתמש בקואורדינטות ל-Leaftlet
                            })
                            .catch(error => {
                                console.error('שגיאה בגיאוקודינג:', error);
                            });
                    });
                    buttonDiv.appendChild(changeLocationButton);

                }
                else if (!iscManager) {
                    // הוספת כפתור להזמנה
                    const orderButton = document.createElement('button');
                    orderButton.textContent = 'להזמנה';
                    orderButton.classList.add('order-btn'); // הוספת כיתה לסגנון
                    orderButton.addEventListener('click', () => {
                        // כאן נשלח את ה-id_copy לדף ההזמנה
                        orderButton.addEventListener('click', () => {
                            let token = localStorage.getItem('token');
                            if (token === null) {
                                const successModal = document.createElement('div');
                                successModal.classList.add('success-modal');
                                successModal.innerHTML = `
                                    <div class="success-container">
                                    <span class="close-btn" id="close-popup2">&times;</span>
                                        <h2>עליך להתחבר למערכת, אם ברצונך לבצע הזמנה.</h2>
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
                                window.location.href = `renr.html?id_copy=${copy.id_copy}`; // שים לב ש-id_copy צריך להיות בעותק
                            }
                        });
                    });
                    buttonDiv.appendChild(orderButton);
                }
                // copyDiv.appendChild(orderButton); // הוספת כפתור ההזמנה
                copyDiv.appendChild(locationInfo);
                // copyDiv.appendChild(googleMapsButton);
                // copyDiv.appendChild(changeLocationButton);
                copyDiv.appendChild(buttonDiv)
                if (iscManager) {

                    const deleteIcon = document.createElement('div');
                    deleteIcon.classList.add('delete-icon2');
                    deleteIcon.textContent = '🗑️';
                    deleteIcon.onclick = () => openDeleteDialog(copy.id_copy);
                    copyDiv.appendChild(deleteIcon);

                }
                container.appendChild(copyDiv);

            }
        });
        if (count === 0) {
            console.log("hdkjhsk")
            const noProductsMessage = document.getElementById('no-products-message');
            noProductsMessage.style.display = 'block';
        }
    };
    // קריאה לשרת (החלף ב-API אמיתי)
    const response = await fetch(`http://localhost:3000/pcopy/${scooterId}`);
    allCopies = await response.json(); // שמירת כל העותקים במשתנה
    createCopiesElements(allCopies);

    // יצירת רשימת ערים ורחובות ייחודיים מהעותקים
    // const uniqueCities = [...new Set(allCopies.map(copy => copy.city))];
    // const uniqueStreets = [...new Set(allCopies.map(copy => copy.street))];

    // פונקציה לסינון העותקים לפי עיר ורחוב
    function filterCopies(city = '', street = '') {
        let filteredCopies = allCopies;

        // סינון לפי עיר אם הוזנה
        if (city) {
            filteredCopies = filteredCopies.filter(copy => copy.city.toLowerCase().includes(city.toLowerCase()));
        }

        // סינון לפי רחוב אם הוזן
        if (street) {
            filteredCopies = filteredCopies.filter(copy => copy.street.toLowerCase().includes(street.toLowerCase()));
        }

        // אם אין תוצאות
        if (filteredCopies.length > 0) {
            createCopiesElements(filteredCopies);
        } else {
            document.getElementById('copies-container').innerHTML = `<p id="text_not_found">לא נמצאו עותקים בעיר ${city} וברחוב ${street}</p>`;
        }
    }

    // הפעלת השלמה אוטומטית ושילוב בין חיפוש עיר ורחוב
    const citySearchInput = document.getElementById('city-search');
    const streetSearchInput = document.getElementById('street-search');

    // מעקב אחרי שינויים בשדה העיר
    citySearchInput.addEventListener('input', () => {
        const city = citySearchInput.value;
        const street = streetSearchInput.value;

        if (city === '' && street === '') {
            createCopiesElements(allCopies); // אם שניהם ריקים, הצג את כל העותקים
        } else {
            filterCopies(city, street); // סינון לפי עיר ורחוב
        }
    });

    // מעקב אחרי שינויים בשדה הרחוב
    streetSearchInput.addEventListener('input', () => {
        const city = citySearchInput.value;
        const street = streetSearchInput.value;

        if (city === '' && street === '') {
            createCopiesElements(allCopies); // אם שניהם ריקים, הצג את כל העותקים
        } else {
            filterCopies(city, street); // סינון לפי עיר ורחוב
        }
    });



    // דוגמה לקריאה לשרת (ניתן להחליף ב-API אמיתי)
    const response2 = await fetch(`http://localhost:3000/pcopy/${scooterId}`);
    const data = await response2.json();
    console.log(data)
    createCopiesElements(data);
    function openMapOverlay(lat, lng, copy) {
        const mapOverlay = document.createElement('div');
        mapOverlay.classList.add('map-overlay');
        mapOverlay.innerHTML = `
            <div id="map"></div>
            <button id="save-location">אישור</button>
            <button id="close-location">סגור</button>
        `;
        document.body.appendChild(mapOverlay);

        // יצירת מפה
        const map = L.map('map').setView([lat, lng], 15);

        // הוספת שכבת מפה מ-OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
        }).addTo(map);

        // סימון המיקום הנוכחי
        const marker = L.marker([lat, lng]).addTo(map);

        // הוספת פונקציית חיפוש
        const geocoder = L.Control.geocoder().addTo(map);

        // הוספת אירוע קליק למפה
        map.on('click', function (e) {
            const coords = e.latlng;
            marker.setLatLng([coords.lat, coords.lng]); // עדכן את המיקום של הסימן
        });


        // שמירת המיקום החדש
        document.getElementById('save-location').addEventListener('click', async () => {
            const newCoords = marker.getLatLng();
            const address = await getAddress(newCoords.lat, newCoords.lng);
            const newCopy = {
                id_copy: copy.id_copy,
                city: address.city,
                street: address.street,
                status: 1,
                house_number: address.houseNumber,
                id_Prod: copy.id_Prod
            }
            console.log(newCopy)
            const addCopy = await fetch(`http://localhost:3000/pcopy/${copy.id_copy}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newCopy),
            });
            closeMap();
            window.location.reload();
        });
        document.getElementById('close-location').addEventListener('click', () => {
            closeMap();
        });
    }

    function closeMap() {
        const overlay = document.querySelector('.map-overlay');
        if (overlay) {
            overlay.remove(); // הסר את ה-iframe
        }
    }
    async function getAddress(lat, lng) {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();

            // בדוק אם יש כתובת
            if (data && data.address) {
                const address = data.address;
                const city = address.city || address.town || address.village || "עיר לא נמצאה";
                const street = address.road || "רחוב לא נמצא";
                const houseNumber = address.house_number || "מספר לא נמצא";

                return {
                    city,
                    street,
                    houseNumber
                };
            } else {
                throw new Error('No address found');
            }
        } catch (error) {
            console.error('Error fetching address:', error);
            return null;
        }
    }
    document.getElementById('add-copy-button').addEventListener('click', () => {
        openNewCopyOverlay();
    });
    if (!iscManager) {
        document.getElementById("add-copy-button").style.display = "none";
    }

    function openNewCopyOverlay() {
        const mapOverlay = document.createElement('div');
        mapOverlay.classList.add('map-overlay');
        mapOverlay.innerHTML = `
            <h2>בחר מיקום לעותק החדש</h2>
            <div id="map"></div>
            <button id="save-location">אישור</button>
            <button id="close-location">סגור</button>
        `;
        document.body.appendChild(mapOverlay);

        // יצירת מפה
        const map = L.map('map').setView([31.771959, 35.217018], 10); // קואורדינטות בירושלים כדוגמה

        // הוספת שכבת מפה מ-OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
        }).addTo(map);
        // הוספת גיאוקודר לחיפוש מיקום
        const geocoder = L.Control.Geocoder.nominatim();
        const control = L.Control.geocoder({
            query: '', // ברירת מחדל ללא חיפוש
            placeholder: 'חפש מיקום...',
            defaultMarkGeocode: false
        }).addTo(map);

        // הוספת אירוע כאשר בוחרים מיקום מהחיפוש
        control.on('markgeocode', function (e) {
            const latlng = e.geocode.center;
            map.setView(latlng, 13); // זום למיקום הנבחר
            marker.setLatLng(latlng); // עדכון הסמן למיקום הנבחר
        });
        // סימון מיקום על המפה
        const marker = L.marker([31.771959, 35.217018]).addTo(map);

        // הוספת אירוע קליק למפה כדי להזיז את הסמן
        map.on('click', function (e) {
            const coords = e.latlng;
            marker.setLatLng([coords.lat, coords.lng]); // עדכון הסמן
        });

        document.getElementById('save-location').addEventListener('click', async () => {
            const newCoords = marker.getLatLng();
            const address = await getAddress(newCoords.lat, newCoords.lng);
            const response = await fetch('http://localhost:3000/pcopy');
            const data2 = await response.json();
            let max = 0;
            data2.forEach(copy => {
                if (copy.id_copy > max)
                    max = copy.id_copy;
            });
            const newCopy = {
                city: address.city, // עדכני בהתאם לתוצאות הפונקציה שתחפשי כתובת
                street: address.street,
                house_number: address.houseNumber,
                id_copy: max + 1,
                status: 1,
                id_Prod: scooterId
            };
            const addCopy = await fetch(`http://localhost:3000/pcopy`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newCopy),
            });

            const response2 = await fetch(`http://localhost:3000/prodType/${scooterId}`);
            const prodType = await response2.json();
            console.log(prodType)
            prodType[0].Quantity_in_stock = prodType[0].Quantity_in_stock + 1;

            const updateProdType = await fetch(`http://localhost:3000/prodType/${scooterId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(prodType[0]),
            });
            // הוסיפי אותו לשרת

            closeMap();
            data.push(newCopy);
            createCopiesElements(data);
        });

        document.getElementById('close-location').addEventListener('click', () => {
            closeMap();
        });
    }

    function closeMap() {
        const overlay = document.querySelector('.map-overlay');
        if (overlay) {
            overlay.remove(); // הסר את החלונית
        }
    }
    function openDeleteDialog(id) {
        currentCopy = id; // שמירת מזהה הקורקינט
        document.getElementById("delete-dialog").style.display = "block";
    }

    document.getElementById("close-dialog").addEventListener('click', closeDeleteDialog);
    document.getElementById("confirm-delete").addEventListener('click', deletecopy);
    document.getElementById("cancel-delete").addEventListener('click', closeDeleteDialog);

    function closeDeleteDialog() {
        document.getElementById("delete-dialog").style.display = "none";
    }
    async function deletecopy() {
        const response = await fetch(`http://localhost:3000/pcopy/${currentCopy}`, {
            method: 'DELETE',
        });
        const response2 = await fetch(`http://localhost:3000/prodType/${scooterId}`, {
            method: 'GET'
        });
        const scooter2 = await response2.json(); // מקבל את הנתונים
        scooter2[0].Quantity_in_stock = scooter2[0].Quantity_in_stock - 1;
        const response3 = await fetch(`http://localhost:3000/prodType/${scooterId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(scooter2[0]),
        });
        if (response.ok && response2.ok && response3.ok) {
            // עדכון התבצע בהצלחה, מרעננים את הדף
            window.location.reload();
        } else {
            console.error('Failed to update copy');
        }
        closeDeleteDialog();

    }

    // אל תשכחי לכלול את הקוד הבא ב-HTML שלך (כדי לכלול את Leaflet Control Geocoder):
    // <script src="https://unpkg.com/leaflet-control-geocoder/dist/Control.Geocoder.js"></script>
});