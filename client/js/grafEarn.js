// פונקציה שמביאה את הנתונים מהשרת
async function fetchRentalProfits() {
    const response = await fetch('http://localhost:3000/rentSum'); // מסלול לדף שמבצע את השאילתה בשרת
    const data = await response.json();
    console.log(data); // בדוק מה מוחזר מהשרת
    return data;
}

// פונקציה ליצירת הגרף
async function renderChart() {
    const data = await fetchRentalProfits();

    // מערך של חודשים עם ערכים ריקים
    const monthlyTotals = Array(12).fill(0);

    // עיבוד הנתונים עבור הגרף
    data.forEach(item => {
        monthlyTotals[item.rental_month - 1] = item.monthly_total; // מיקום המידע במערך (0-11)
    });

    // יצירת הגרף
    const ctx = document.getElementById('revenueChart').getContext('2d');
    const earningsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'],
            datasets: [{
                label: 'רווחים לחודש',
                data: monthlyTotals,
                backgroundColor: 'rgba(34, 139, 34, 0.8)',
                borderColor: 'rgba(34, 139, 34, 1)',
                borderWidth: 2,
                borderRadius: 5,
                hoverBackgroundColor: 'rgba(0, 100, 0, 1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'רווחים (ש"ח)',
                        color: '#228B22',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'חודש',
                        color: '#228B22',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// קריאה לפונקציה שתציג את הגרף
renderChart();
