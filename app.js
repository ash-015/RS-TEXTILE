// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyD7CSsPu6jk82HyteIaVZ5XR9gv9HiqExg",
    authDomain: "final-19d78.firebaseapp.com",
    projectId: "final-19d78",
    storageBucket: "final-19d78.firebasestorage.app",
    messagingSenderId: "1031737862367",
    appId: "1:1031737862367:web:c2676fb3a718622f25e16a",
    measurementId: "G-5TST3CWW7B"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();
const collectionName = "textile_stock";

// DOM Elements
const loginSection = document.getElementById('login-section');
const mainContent = document.getElementById('main-content');
const sidebar = document.getElementById('sidebar');
const loginForm = document.getElementById('login-form');
const loginIdInput = document.getElementById('login-id');
const loginPassInput = document.getElementById('login-pass');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const toastContainer = document.getElementById('toast-container');

// Navigation Elements
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.content-section');

// Stock Form Elements
const stockForm = document.getElementById('stock-form');
const stockIdInput = document.getElementById('stock-id');
const fabricTypeInput = document.getElementById('fabric-type');
const fabricColorNameInput = document.getElementById('fabric-color-name');
const fabricQtyInput = document.getElementById('fabric-qty');
const fabricDateInput = document.getElementById('fabric-date');
const fabricPriceInput = document.getElementById('fabric-price');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Sales Form Elements
const salesForm = document.getElementById('sales-form');
const saleStockSelect = document.getElementById('sale-stock-item');
const saleQtyInput = document.getElementById('sale-qty');
const salePriceInput = document.getElementById('sale-price');
const saleDateInput = document.getElementById('sale-date');
const availableQtyMsg = document.getElementById('available-qty-msg');

// Tables & Stats
const stockTableBody = document.getElementById('stock-table-body');
const salesTableBody = document.getElementById('sales-table-body');
const activityLogsBody = document.getElementById('activity-logs-body');
const recentLogsList = document.getElementById('recent-logs-list');

const totalStockCount = document.getElementById('total-stock-count');
const totalSalesValue = document.getElementById('total-sales-value');
const totalProfitValue = document.getElementById('total-profit-value');
const lowStockCount = document.getElementById('low-stock-count');
const filterSearch = document.getElementById('filter-search');

// New Form Elements
const supplierForm = document.getElementById('supplier-form');
const customerForm = document.getElementById('customer-form');
const expenseForm = document.getElementById('expense-form');

const supplierNameInput = document.getElementById('supplier-name');
const supplierMaterialInput = document.getElementById('supplier-material');
const supplierContactInput = document.getElementById('supplier-contact');

const customerNameInput = document.getElementById('customer-name');
const customerInfoInput = document.getElementById('customer-info');
const customerContactInput = document.getElementById('customer-contact');

const expenseCategoryInput = document.getElementById('expense-category');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseNoteInput = document.getElementById('expense-note');
const expenseDateInput = document.getElementById('expense-date');

// New Table Bodies
const suppliersTableBody = document.getElementById('suppliers-table-body');
const customersTableBody = document.getElementById('customers-table-body');
const expenseTableBody = document.getElementById('expense-table-body');
const employeesTableBody = document.getElementById('employees-table-body');

// Settings Elements
const employeeForm = document.getElementById('employee-form');
const businessForm = document.getElementById('business-form');
const passwordForm = document.getElementById('password-form');

const empNameInput = document.getElementById('emp-name');
const empRoleInput = document.getElementById('emp-role');
const empSalaryInput = document.getElementById('emp-salary');

const companyNameInput = document.getElementById('setup-company-name');
const currencyInput = document.getElementById('setup-currency');
const contactInfoInput = document.getElementById('setup-contact');

const currentPassInput = document.getElementById('current-pass');
const newPassInput = document.getElementById('new-pass');

// State
let stockData = [];
let salesData = [];
let suppliersData = [];
let customersData = [];
let expensesData = [];
let employeesData = [];
let currentUser = "Admin";
let authPassword = "PASS123"; // Initial password

// --- Navigation Logic ---
navItems.forEach(item => {
    item.addEventListener('click', () => {
        const targetSection = item.getAttribute('data-section');

        // Update active nav
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        // Show target section
        sections.forEach(sec => {
            sec.classList.add('d-none');
            if (sec.id === targetSection) sec.classList.remove('d-none');
        });
    });
});

// --- Authentication Logic ---
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = loginIdInput.value.trim();
    const pass = loginPassInput.value.trim();

    if (id === "ADMIN" && pass === authPassword) {
        loginSection.classList.add('d-none');
        mainContent.classList.remove('d-none');
        sidebar.classList.remove('d-none');
        loadAllData();
    } else {
        loginError.classList.remove('d-none');
        setTimeout(() => loginError.classList.add('d-none'), 3000);
    }
});

logoutBtn.addEventListener('click', () => {
    mainContent.classList.add('d-none');
    sidebar.classList.add('d-none');
    loginSection.classList.remove('d-none');
    loginForm.reset();
});

// --- Data Loading ---
function loadAllData() {
    // Real-time Stock
    db.collection("textile_stock").orderBy("date", "desc").onSnapshot(snapshot => {
        stockData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        renderStockTable();
        updateSalesStockDropdown();
        calculateStats();
        updateChart(stockData);
    });

    // Real-time Sales
    db.collection("sales").orderBy("date", "desc").onSnapshot(snapshot => {
        salesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        renderSalesTable();
        calculateStats();
    });

    // Real-time Suppliers
    db.collection("suppliers").orderBy("name", "asc").onSnapshot(snapshot => {
        suppliersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        renderSuppliersTable();
    });

    // Real-time Customers
    db.collection("customers").orderBy("name", "asc").onSnapshot(snapshot => {
        customersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        renderCustomersTable();
    });

    // Real-time Expenses
    db.collection("expenses").orderBy("date", "desc").onSnapshot(snapshot => {
        expensesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        renderExpenseTable();
        calculateStats();
        updateFinanceChart();
    });

    // Real-time Employees
    db.collection("employees").orderBy("name", "asc").onSnapshot(snapshot => {
        employeesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        renderEmployeesTable();
        calculateStats();
    });

    // Real-time Logs
    db.collection("activity_logs").orderBy("timestamp", "desc").limit(50).onSnapshot(snapshot => {
        const logs = snapshot.docs.map(doc => doc.data());
        renderLogs(logs);
    });
}

// --- Firestore Logic ---

// --- Logging Logic ---
function logAction(action, category, details) {
    const logEntry = {
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        action: action, // 'CREATE', 'UPDATE', 'DELETE'
        category: category, // 'STOCK', 'SALE'
        details: details,
        user: currentUser
    };
    db.collection("activity_logs").add(logEntry);
}

function renderLogs(logs) {
    activityLogsBody.innerHTML = "";
    recentLogsList.innerHTML = "";

    logs.forEach(log => {
        const time = log.timestamp ? new Date(log.timestamp.seconds * 1000).toLocaleString() : "Just now";

        // Full Log Table
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${time}</td>
            <td><span class="badge ${log.action === 'CREATE' ? 'bg-success' : log.action === 'DELETE' ? 'bg-danger' : 'bg-warning'}">${log.action}</span></td>
            <td>${log.category}</td>
            <td>${log.details}</td>
            <td>${log.user}</td>
        `;
        activityLogsBody.appendChild(row);

        // Recent Activity List (Dashboard)
        const item = document.createElement('div');
        item.className = `activity-item ${log.action.toLowerCase()}`;
        item.innerHTML = `
            <div class="d-flex justify-content-between">
                <strong>${log.category}: ${log.action}</strong>
                <small>${time}</small>
            </div>
            <div class="small">${log.details}</div>
        `;
        recentLogsList.appendChild(item);
    });
}

// Add / Update Stock
stockForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = stockIdInput.value;
    const qty = parseFloat(fabricQtyInput.value);

    const stockItem = {
        type: fabricTypeInput.value,
        colorName: fabricColorNameInput.value.trim(),
        qty: qty,
        date: fabricDateInput.value,
        price: parseFloat(fabricPriceInput.value),
        total: qty * parseFloat(fabricPriceInput.value)
    };

    if (id) {
        db.collection("textile_stock").doc(id).update(stockItem)
            .then(() => {
                logAction('UPDATE', 'STOCK', `Updated stock: ${stockItem.type} (${stockItem.qty}KG)`);
                resetForm();
                showToast("Stock updated successfully!", 'success');
            });
    } else {
        db.collection("textile_stock").add(stockItem)
            .then(() => {
                logAction('CREATE', 'STOCK', `Added new stock: ${stockItem.type} (${stockItem.qty}KG)`);
                resetForm();
                showToast("New stock added successfully!", 'success');
            });
    }
});

// --- Sales Logic ---
function updateSalesStockDropdown() {
    saleStockSelect.innerHTML = '<option value="" disabled selected>Select from Stock</option>';
    stockData.forEach(item => {
        if (item.qty > 0) {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = `${item.type} - ${item.colorName} (${item.qty}KG)`;
            saleStockSelect.appendChild(option);
        }
    });
}

saleStockSelect.addEventListener('change', () => {
    const item = stockData.find(s => s.id === saleStockSelect.value);
    if (item) {
        availableQtyMsg.textContent = `Available: ${item.qty} KG | Cost: ₹${item.price}/KG`;
        salePriceInput.value = item.price + 50; // Suggested markup
    }
});

salesForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const stockId = saleStockSelect.value;
    const qtySold = parseFloat(saleQtyInput.value);
    const sellPrice = parseFloat(salePriceInput.value);
    const stockItem = stockData.find(s => s.id === stockId);

    if (qtySold > stockItem.qty) {
        showToast("Insufficient stock!", "error");
        return;
    }

    const saleEntry = {
        stockId: stockId,
        itemType: stockItem.type,
        qty: qtySold,
        costPrice: stockItem.price,
        sellPrice: sellPrice,
        totalSale: qtySold * sellPrice,
        profit: (sellPrice - stockItem.price) * qtySold,
        date: saleDateInput.value,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    // Update Stock Qty and Record Sale
    const batch = db.batch();
    const stockRef = db.collection("textile_stock").doc(stockId);
    const saleRef = db.collection("sales").doc();

    batch.update(stockRef, { qty: stockItem.qty - qtySold });
    batch.set(saleRef, saleEntry);

    batch.commit().then(() => {
        logAction('CREATE', 'SALE', `Sold ${qtySold}KG of ${stockItem.type} for ₹${saleEntry.totalSale}`);
        salesForm.reset();
        availableQtyMsg.textContent = "";
        showToast("Sale completed successfully!", "success");
    }).catch(err => {
        showToast("Sale failed: " + err.message, "error");
    });
});

// --- Suppliers Logic ---
supplierForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entry = {
        name: supplierNameInput.value.trim(),
        material: supplierMaterialInput.value.trim(),
        contact: supplierContactInput.value.trim()
    };
    db.collection("suppliers").add(entry).then(() => {
        logAction('CREATE', 'SUPPLIER', `Added supplier: ${entry.name}`);
        supplierForm.reset();
        showToast("Supplier added!", "success");
    });
});

function renderSuppliersTable() {
    suppliersTableBody.innerHTML = "";
    suppliersData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.material}</td>
            <td>${item.contact}</td>
            <td>
                <button class="btn btn-sm glass-btn-sm text-danger" onclick="deleteItem('suppliers', '${item.id}')"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        suppliersTableBody.appendChild(row);
    });
}

// --- Customers Logic ---
customerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entry = {
        name: customerNameInput.value.trim(),
        info: customerInfoInput.value.trim(),
        contact: customerContactInput.value.trim()
    };
    db.collection("customers").add(entry).then(() => {
        logAction('CREATE', 'CUSTOMER', `Added customer: ${entry.name}`);
        customerForm.reset();
        showToast("Customer added!", "success");
    });
});

function renderCustomersTable() {
    customersTableBody.innerHTML = "";
    customersData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.info}</td>
            <td>${item.contact}</td>
            <td>
                <button class="btn btn-sm glass-btn-sm text-danger" onclick="deleteItem('customers', '${item.id}')"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        customersTableBody.appendChild(row);
    });
}

// --- Expenses Logic ---
expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entry = {
        category: expenseCategoryInput.value,
        amount: parseFloat(expenseAmountInput.value),
        note: expenseNoteInput.value.trim(),
        date: expenseDateInput.value,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };
    db.collection("expenses").add(entry).then(() => {
        logAction('CREATE', 'EXPENSE', `Recorded expense: ₹${entry.amount} for ${entry.category}`);
        expenseForm.reset();
        showToast("Expense recorded!", "success");
    });
});

function renderExpenseTable() {
    expenseTableBody.innerHTML = "";
    expensesData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.date}</td>
            <td>${item.category}</td>
            <td>${item.note}</td>
            <td class="text-danger">-₹${item.amount.toFixed(2)}</td>
            <td>
                <button class="btn btn-sm glass-btn-sm text-danger" onclick="deleteItem('expenses', '${item.id}')"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        expenseTableBody.appendChild(row);
    });
}

window.deleteItem = (collection, id) => {
    if (confirm("Delete this entry?")) {
        db.collection(collection).doc(id).delete()
            .then(() => showToast("Deleted successfully!", 'success'));
    }
};

// --- Employee Logic ---
employeeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entry = {
        name: empNameInput.value.trim(),
        role: empRoleInput.value.trim(),
        salary: parseFloat(empSalaryInput.value),
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };
    db.collection("employees").add(entry).then(() => {
        logAction('CREATE', 'EMPLOYEE', `Registered employee: ${entry.name}`);
        employeeForm.reset();
        showToast("Employee registered!", "success");
    });
});

function renderEmployeesTable() {
    employeesTableBody.innerHTML = "";
    employeesData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.role}</td>
            <td>₹${item.salary.toLocaleString()}</td>
            <td>
                <button class="btn btn-sm glass-btn-sm text-danger" onclick="deleteItem('employees', '${item.id}')"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        employeesTableBody.appendChild(row);
    });
}

// --- Settings Logic ---
businessForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = companyNameInput.value;
    document.querySelectorAll('.sidebar-header span').forEach(el => el.innerText = name);
    document.querySelectorAll('.text-glow').forEach(el => el.innerText = name);
    showToast("Business profile updated!", "success");
});

passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (currentPassInput.value === authPassword) {
        authPassword = newPassInput.value;
        passwordForm.reset();
        showToast("Password changed successfully!", "success");
    } else {
        showToast("Incorrect current password!", "error");
    }
});

// --- Invoice Printing ---
window.printInvoice = (saleId) => {
    const sale = salesData.find(s => s.id === saleId);
    if (!sale) return;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Invoice - ${sale.id}</title>
                <style>
                    body { font-family: sans-serif; padding: 40px; }
                    .header { text-align: center; margin-bottom: 40px; }
                    .details { margin-bottom: 20px; }
                    table { width: 100%; border-collapse: collapse; }
                    th, td { padding: 10px; border: 1px solid #ccc; text-align: left; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>RS TEXTILE</h1>
                    <p>Sales Invoice</p>
                </div>
                <div class="details">
                    <p><strong>Date:</strong> ${sale.date}</p>
                    <p><strong>Sale ID:</strong> ${sale.id}</p>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Quantity</th>
                            <th>Price/KG</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>${sale.itemType}</td>
                            <td>${sale.qty} KG</td>
                            <td>₹${sale.sellPrice}</td>
                            <td>₹${sale.totalSale.toFixed(2)}</td>
                        </tr>
                    </tbody>
                </table>
                <div style="text-align: right; margin-top: 20px;">
                    <h3>Total: ₹${sale.totalSale.toFixed(2)}</h3>
                </div>
                <script>window.print();</script>
            </body>
        </html>
    `);
    printWindow.document.close();
};


function resetForm() {
    stockForm.reset();
    stockIdInput.value = "";
    // Reset Color Picker default

    saveBtn.innerHTML = "Save Stock";
    saveBtn.classList.remove('btn-warning');
    saveBtn.classList.add('btn-success');
    cancelBtn.classList.add('d-none');
}

cancelBtn.addEventListener('click', resetForm);

// Edit Stock
window.editStock = (id) => {
    const item = stockData.find(s => s.id === id);
    if (!item) return;

    stockIdInput.value = item.id;
    fabricTypeInput.value = item.type || "";
    fabricColorNameInput.value = item.colorName || "";
    // fabricColorHexInput.value = item.colorHex || "#000000"; // Removed
    fabricQtyInput.value = item.qty;
    fabricDateInput.value = item.date;
    fabricPriceInput.value = item.price;

    saveBtn.innerHTML = "Update Stock";
    saveBtn.classList.remove('btn-success');
    saveBtn.classList.add('btn-warning');
    cancelBtn.classList.remove('d-none');

    // Scroll to form
    stockForm.scrollIntoView({ behavior: 'smooth' });
};

// Delete Stock
window.deleteStock = (id) => {
    if (confirm("Are you sure you want to delete this item?")) {
        db.collection(collectionName).doc(id).delete()
            .then(() => showToast("Item deleted successfully!", 'success'))
            .catch((error) => {
                console.error("Error removing document: ", error);
                showToast("Error deleting item: " + error.message, 'error');
            });
    }
};

// --- UI Rendering ---
function renderStockTable(dataToRender = null) {
    const displayData = dataToRender || stockData;
    stockTableBody.innerHTML = "";
    displayData.forEach(item => {
        const row = document.createElement('tr');
        const status = item.qty < 50 ? 'Low' : 'OK';
        row.innerHTML = `
            <td>${item.date}</td>
            <td class="fw-bold">${item.type}</td>
            <td>${item.colorName}</td>
            <td><span class="badge ${status === 'Low' ? 'bg-danger' : 'bg-success'}">${status}</span></td>
            <td>${item.qty} KG</td>
            <td>₹${item.price}</td>
            <td>
                <button class="btn btn-sm glass-btn-sm text-warning" onclick="editStock('${item.id}')"><i class="fa-solid fa-pen"></i></button>
                <button class="btn btn-sm glass-btn-sm text-danger" onclick="deleteStock('${item.id}')"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        stockTableBody.appendChild(row);
    });
}

function renderSalesTable() {
    salesTableBody.innerHTML = "";
    salesData.forEach(sale => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${sale.date}</td>
            <td class="fw-bold">${sale.itemType}</td>
            <td>${sale.qty} KG</td>
            <td>₹${sale.sellPrice}</td>
            <td class="text-success">₹${sale.totalSale.toFixed(2)}</td>
            <td>
                <button class="btn btn-sm glass-btn-sm text-info" onclick="printInvoice('${sale.id}')" title="Print Invoice">
                    <i class="fa-solid fa-print"></i>
                </button>
            </td>
        `;
        salesTableBody.appendChild(row);
    });
}

function calculateStats() {
    const totalQty = stockData.reduce((sum, item) => sum + item.qty, 0);
    const lowCount = stockData.filter(item => item.qty < 50).length;
    const totalRevenue = salesData.reduce((sum, sale) => sum + (sale.totalSale || 0), 0);
    const totalSaleProfit = salesData.reduce((sum, sale) => sum + (sale.profit || 0), 0);
    const totalExpenses = expensesData.reduce((sum, exp) => sum + (exp.amount || 0), 0);
    
    // Net profit = Gross Prof (from sales) - Other expenses
    const netProfit = totalSaleProfit - totalExpenses;
    const profitMargin = totalRevenue > 0 ? ((totalSaleProfit / totalRevenue) * 100).toFixed(1) : 0;

    totalStockCount.innerText = totalQty.toLocaleString();
    totalSalesValue.innerText = `₹${totalRevenue.toLocaleString()}`;
    totalProfitValue.innerText = `₹${netProfit.toLocaleString()}`;
    lowStockCount.innerText = lowCount;

    // Badge logic
    const badge = document.getElementById('low-stock-badge');
    if (badge) {
        if (lowCount > 0) {
            badge.innerText = lowCount;
            badge.classList.remove('d-none');
        } else {
            badge.classList.add('d-none');
        }
    }

    // Performance Metrics
    const marginElem = document.getElementById('profit-margin-percent');
    if (marginElem) marginElem.innerText = `${profitMargin}%`;

    const empCountElem = document.getElementById('active-employees-count');
    if (empCountElem) empCountElem.innerText = employeesData.length;

    const partnerCountElem = document.getElementById('total-partners-count');
    if (partnerCountElem) partnerCountElem.innerText = suppliersData.length + customersData.length;

    // Update charts
    updateChart(stockData);
    updateFinanceChart();
    // Performance Optimization: Update Date & Time
    const dt = new Date().toLocaleString();
    const dtElem = document.getElementById('current-date-time');
    if (dtElem) dtElem.innerText = dt;
}


let financeChartInstance = null;
function updateFinanceChart() {
    const canvas = document.getElementById('financeChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const totalRevenue = salesData.reduce((sum, sale) => sum + (sale.totalSale || 0), 0);
    const totalExpenses = expensesData.reduce((sum, exp) => sum + (exp.amount || 0), 0);

    if (financeChartInstance) financeChartInstance.destroy();

    financeChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Revenue', 'Expenses'],
            datasets: [{
                data: [totalRevenue, totalExpenses],
                backgroundColor: ['#38ef7d', '#f44336'],
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom', labels: { color: 'white' } },
                title: { display: true, text: 'Financial Breakdown', color: 'white' }
            }
        }
    });
}

let chartInstance = null;
function updateChart(data) {
    const canvas = document.getElementById('stockChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const stockPrice = data.reduce((acc, item) => {
        acc[item.type] = (acc[item.type] || 0) + (item.qty * item.price);
        return acc;
    }, {});

    const labels = Object.keys(stockPrice);
    const values = Object.values(stockPrice);

    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(ctx, {
        type: 'bar', // Changed to bar for professional stock value view
        data: {
            labels: labels,
            datasets: [{
                label: 'Stock Value (₹)',
                data: values,
                backgroundColor: 'rgba(118, 75, 162, 0.6)',
                borderColor: '#764ba2',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: { 
                legend: { display: false },
                title: { display: true, text: 'Inventory Value by Fabric Type', color: 'white' }
            },
            scales: {
                y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: 'white' } },
                x: { grid: { display: false }, ticks: { color: 'white' } }
            }
        }
    });
}

// --- Filtering ---
function applyFilters() {
    const searchVal = filterSearch.value.toLowerCase();
    const filtered = stockData.filter(item => {
        return (item.type || "").toLowerCase().includes(searchVal) ||
               (item.colorName || "").toLowerCase().includes(searchVal);
    });
    renderStockTable(filtered);
    updateChart(filtered);
}

if (filterSearch) {
    filterSearch.addEventListener('input', applyFilters);
}

// --- Export to CSV ---
const exportBtn = document.getElementById('export-btn');

function exportToCSV() {
    if (stockData.length === 0 && salesData.length === 0) {
        showToast("No data available to export.", 'error');
        return;
    }

    try {
        let csvContent = "data:text/csv;charset=utf-8,";
        
        // Stock Data
        csvContent += "--- INVENTORY DATA ---\n";
        csvContent += "Date,Type,Color,Quantity (KG),Price,Total Value\n";
        stockData.forEach(item => {
            csvContent += `${item.date},${item.type},${item.colorName},${item.qty},${item.price},${(item.qty * item.price).toFixed(2)}\n`;
        });

        csvContent += "\n--- SALES DATA ---\n";
        csvContent += "Date,Item Type,Quantity,Price,Total Sale\n";
        salesData.forEach(sale => {
            csvContent += `${sale.date},${sale.itemType},${sale.qty},${sale.sellPrice},${sale.totalSale.toFixed(2)}\n`;
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `rs_textile_report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showToast("Report exported successfully!", 'success');
    } catch (error) {
        showToast("Export failed: " + error.message, 'error');
    }
}

if (exportBtn) {
    exportBtn.addEventListener('click', exportToCSV);
}