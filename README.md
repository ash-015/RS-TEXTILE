# RS Textile Stock Manager (Cloud Edition)

A high-performance, cloud-integrated ERP solution tailored for the Textile Industry. Built with a focus on Glassmorphism design and real-time data synchronization.

---

## 📑 Project Overview
This project is a comprehensive **Enterprise Resource Planning (ERP)** system for textile businesses. It replaces manual stock-keeping with an automated, cloud-synced dashboard that manages Inventory, Sales, HR, CRM, and Finance in one unified interface.

### 🎯 Core Objectives
1. **Automation**: Eliminate manual errors in stock counting.
2. **Cloud-Sync**: Real-time database updates using Google Firebase.
3. **Analytics**: Business intelligence through interactive data visualization.
4. **Efficiency**: Streamlined workflow from purchase to sale.

---

## 🌟 Key Features

### 1-📦 Inventory & Stock Control
- **Real-time Tracking**: Monitor fabric quantity (KG) and cost in real-time.
- **Low Stock Alerts**: Automatic visual badges for items falling below safety levels (50 KG threshold).
- **Multiple Fabric Types**: Built-in support for Cotton, Silk, Wool, Linen, Polyester, Velvet, Rayon, etc.
- **Stock Value Bar Chart**: Displays the total monetary value (₹) of inventory by fabric type.

### 2-💰 Finance & Sales Management
- **Sales Automation**: Automatically deducts from inventory quantity upon recording a sale.
- **Profit Calculation**: Net profit calculation considering (Sell Price - Cost Price) per item minus Operational Expenses.
- **Operational Expense Logging**: Record outgoings for Rent, Staff Salary, Electricity, Marketing, and more.
- **Revenue vs. Expense Chart**: A doughnut chart comparing total turnover against business costs.

### 3-📑 Operations & Documentation
- **Invoicing System**: Generate and print professional sales invoices (PDF) with one click.
- **Data Export**: Export complete business reports (Inventory and Sales) to CSV format for external auditing.
- **Activity Log Persistence**: A complete system-wide audit trail recording every critical action (Create, Update, Delete).

### 4-🤝 Partner & HR Management
- **CRM Module**: A customer database with contact details and company information to track loyal clients.
- **Supplier Directory**: Centralized management of vendors and materials sourced.
- **Employee Portal**: Integrated HR module to track staff roles, performance, and monthly salary commitments.

### 5-🛡️ Administration & Security
- **Secure Authentication**: Admin-only access with customizable credentials.
- **Password Security**: Built-in functionality to update administrative passwords.
- **Modern UI/UX**: High-end Glassmorphism design with responsive support for mobile and desktop.

---

## 🛠️ Technology Stack
- **Frontend Architecture**: HTML5 (Structure), Vanilla JavaScript (Logic), ES6 Modules.
- **Design & Styling**: CSS3 (Glassmorphism), Bootstrap 5.3 (Grid & UI Components), Font Awesome (Iconography).
- **Backend & Database**: Firebase Firestore (Real-time NoSQL Cloud Database).
- **Data Analytics**: Chart.js (Dynamic Bar and Doughnut visualizers).

---

## 📈 Database Schema (Firestore Collections)
1. **`textile_stock`**: Stores inventory items (Type, Color, Qty, Cost Price, Purchase Date).
2. **`sales`**: Records every transaction (Item, Qty, Profit, totalSale, Date).
3. **`suppliers`**: Vendor records (Name, Material, Contact).
4. **`customers`**: Client database (Name, Location, Contact).
5. **`employees`**: HR records (Name, Role, Monthly Salary).
6. **`expenses`**: Business costs (Category, Amount, Note, Date).
7. **`activity_logs`**: System audit audit data (Timestamp, Action, Category, User).

---

## 🚀 Installation & Setup
1. **Clone the project** to your local machine.
2. **Firebase Setup**:
   - Create a project at [Firebase Console](https://console.firebase.google.com/).
   - Enable **Firestore Database**.
   - Copy your Web Configuration (API Keys).
3. **Configuration**:
   - Open `app.js` and paste your `firebaseConfig`.
4. **Execution**:
   - Launch `index.html` via a local server (or simply open the file).
   - Login using: `ID: ADMIN` / `Password: PASS123`.

---

## 🏆 Future Enhancements
- **Barcode/QR Support**: Instant stock scanning.
- **WhatsApp Integration**: Sending automated invoices to customers.
- **Multi-Branch syncing**: Tracking stock across multiple warehouses.
- **AI Forecasting (Legacy Support)**: Predicting future demand trends based on historical data.

---

## ⚖️ License
Distributed under the **MIT License**. Copyright © 2026 RS Textile Management.
