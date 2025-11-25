// פונקציה שמוסיפה את הניווט
function loadNav() {
    const navHTML = `
        <img src="../images/logo.png" alt="Logo" class="img" onclick="window.location.href = 'korkinet.html';" />
        <nav class="nav-bar">
            <ul class="nav-links">
                <li><a href="about.html">אודות</a></li>
                <li><a href="services.html">שירותים</a></li>
                <li><a href="mailto:company@example.com">צור קשר</a></li>
                <li><button id="login-btn">Sign In/Up</button></li>
            </ul>
        </nav>
    `;
    document.getElementById('nav-container').innerHTML = navHTML;
}

// פונקציה שמוסיפה את הפוטר
function loadFooter() {
    const footerHTML = `
        <footer class="footer">
            <div class="footer-content">
                <p>&copy; 2024 כל הזכויות שמורות | החברה שלך</p>
                <ul class="footer-links">
                    <li><a href="terms.html">תנאי שימוש</a></li>
                    <li><a href="privacy.html">מדיניות פרטיות</a></li>
                    <li><a href="mailto:company@example.com">יצירת קשר</a></li>
                </ul>
            </div>
        </footer>
    `;
    document.getElementById('footer-container').innerHTML = footerHTML;
}

document.addEventListener('DOMContentLoaded', () => {
    loadNav();
    loadFooter();
});
