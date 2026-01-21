const dashboardData = {
    today: { users: "120", products: "45", orders: "78", revenue: " 1,240" },
    yesterday: { users: "340", products: "72", orders: "92", revenue: " 2,850" },
    weekly: { users: "12,842", products: "182", orders: "1,205", revenue: " 45,230" },
    monthly: { users: "54,200", products: "452", orders: "2,110", revenue: " 1,92,000" }
};

const rangeSelect = document.getElementById('dateRange');
const elements = {
    users: document.getElementById('total-users'),
    products: document.getElementById('total-products'),
    orders: document.getElementById('total-orders'),
    revenue: document.getElementById('total-revenue')
};

rangeSelect.addEventListener('change', (e) => {
    const data = dashboardData[e.target.value];
    
    Object.keys(elements).forEach(key => {
        elements[key].style.transform = "scale(0.8)";
        elements[key].style.opacity = "0";
            
        setTimeout(() => {
            elements[key].innerText = data[key];
            elements[key].style.transform = "scale(1)";
            elements[key].style.opacity = "1";
        }, 200);
    });
});