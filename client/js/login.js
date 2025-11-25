// פונקציה שמוסיפה את הטופס לוגין/סיין-אפ
function loadLoginPopup() {
    const loginHTML = `
        <div class="overlay" id="overlay"></div>
        <div class="login-popup" id="login-popup">
            <span class="close-btn" id="close-popup">&times;</span>
            <form id="login-form">
                <h2 id="form-title">Sign In</h2>
                
                <!-- שדה שם (נראה רק בהרשמה) -->
                <div id="name-field" style="display: none;">
                    <label for="name">Name:</label>
                    <input type="text" id="name" name="name" placeholder="Enter your name" required>
                </div>
                
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required placeholder="Enter your email">
                
                <label for="password">Password:</label>
                <input type="password" id="password" name="password" required placeholder="Enter your password">
                
                <!-- שדה טלפון (נראה רק בהרשמה) -->
                <div id="phone-field" style="display: none;">
                    <label for="phone">Phone:</label>
                    <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" required maxlength="10">

                </div>
                
                <button type="submit" id="submit-btn">Login</button>
                <p id="toggle-link">Don't have an account? <a href="#" id="toggle-form">Sign Up</a></p>
            </form>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', loginHTML);
}

// פונקציה לטפל בהתחברות או בהרשמה
async function handleFormSubmission(isSignUp) {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        let response;
        if (isSignUp) {
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const client = { name, phone, email, passWord: password };

            response = await fetch('http://localhost:3000/client/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(client)
            });
        } else {
            response = await fetch('http://localhost:3000/client/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ "email": email, "passWord": password })
            });
        }

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        if (isSignUp) {
            alert('Registration successful!');
            toggleForm(false);
        } else {
            console.log(result)
            localStorage.setItem('token', result.token);
            alert('Logged in successfully!');
            if (email === "manager@korkinet.co.il") {
                toggleForm(false);
                window.location.href = 'homeManager.html'; // מעבר לעמוד הוספת מוצר
            }
            else
                window.location.reload();
        }
    } catch (error) {
        console.error(isSignUp ? 'Registration error:' : 'Login error:', error);
        console.log(error.message);
        alert("Something went wrong, try again!");
    }
}

// פונקציה לטפל בלוגיקה של מעבר בין הרשמה להתחברות
function toggleForm(isSignUp) {
    const formTitle = document.getElementById('form-title');
    const nameField = document.getElementById('name-field');
    const phoneField = document.getElementById('phone-field');
    const submitBtn = document.getElementById('submit-btn');
    const toggleLink = document.getElementById('toggle-link');

    if (isSignUp) {
        formTitle.textContent = 'Sign Up';
        nameField.style.display = 'block';  // הצגת שדה שם
        phoneField.style.display = 'block';  // הצגת שדה טלפון
        nameField.querySelector('input').required = true; // להפוך את השדה נדרש
        phoneField.querySelector('input').required = true; // להפוך את השדה נדרש
        submitBtn.textContent = 'Register';
        toggleLink.innerHTML = `Already have an account? <a href="#" id="toggle-form">Login</a>`;
    } else {
        formTitle.textContent = 'Sign In';
        nameField.style.display = 'none';  // הסתרת שדה שם
        phoneField.style.display = 'none';  // הסתרת שדה טלפון
        nameField.querySelector('input').required = false; // להפוך את השדה לא נדרש
        phoneField.querySelector('input').required = false; // להפוך את השדה לא נדרש
        submitBtn.textContent = 'Login';
        toggleLink.innerHTML = `Don't have an account? <a href="#" id="toggle-form">Sign Up</a>`;
    }
}
// פונקציה לבדוק אם ה-token פג תוקף
function checkTokenExpiration() {
    const token = localStorage.getItem('token');
    if (token) {
        const payload = JSON.parse(atob(token.split('.')[1])); // פענוח המידע של ה-token
        const expirationTime = payload.exp * 1000; // הזמן בו פג התוקף במילישניות
        const currentTime = Date.now();

        if (currentTime >= expirationTime) {
            const successModal = document.createElement('div');
            successModal.classList.add('success-modal');
            successModal.innerHTML = `
                <div class="success-container">
                <span class="close-btn" id="close-popup2">&times;</span>
                    <h2>פג תוקף הרישום. עליך להתחבר שנית</h2>
                    <button id="view-receipt-btn">להתחברות</button>
                </div>
            `;
            document.body.appendChild(successModal);
            document.getElementById("view-receipt-btn").addEventListener('click', () => {
                showLoginPopup(); // מציג את הפופ-אפ של ההתחברות
                localStorage.removeItem('token'); // מסיר את ה-token הישן
            });
        }
    }
}

// פונקציה להצגת הפופ-אפ של ההתחברות
function showLoginPopup() {
    const loginPopup = document.getElementById('login-popup');
    const overlay = document.getElementById('overlay');
    loginPopup.classList.add('active');
    overlay.classList.add('active');
}

// הוספת הטופס לאחר טעינת הדף
document.addEventListener('DOMContentLoaded', () => {
    loadLoginPopup();
    checkTokenExpiration();

    const loginPopup = document.getElementById('login-popup');
    const overlay = document.getElementById('overlay');
    const loginBtn = document.getElementById('login-btn');
    const closePopup = document.getElementById('close-popup');

    // הצגת הפופ-אפ כשלוחצים על כפתור הלוגין
    loginBtn.addEventListener('click', () => {
        loginPopup.classList.add('active');
        overlay.classList.add('active');
    });

    // סגירת הפופ-אפ כשנלחץ על כפתור הסגירה
    closePopup.addEventListener('click', () => {
        loginPopup.classList.remove('active');
        overlay.classList.remove('active');
    });

    // סגירת הפופ-אפ כשנלחץ מחוץ לאזור הפופ-אפ
    overlay.addEventListener('click', () => {
        loginPopup.classList.remove('active');
        overlay.classList.remove('active');
    });

    // אתחול מצב התחברות
    toggleForm(false); // מציין שהתחלה היא מצב התחברות

    // אירוע לשליחת הטופס
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const isSignUp = document.getElementById('form-title').textContent === 'Sign Up';
        handleFormSubmission(isSignUp);
    });

    // מעבר בין התחברות לרישום
    document.getElementById('toggle-link').addEventListener('click', (e) => {
        e.preventDefault();
        const isSignUp = document.getElementById('form-title').textContent === 'Sign In';
        toggleForm(isSignUp);
    });

    document.getElementById('phone').addEventListener('input', (e) => {
        // הסרת תווים שאינם ספרות
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });
    
});
