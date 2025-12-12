# POS RBAC Quick Start Guide

## 🚀 Getting Started

### Step 1: Open Application
Open `index.html` in your web browser.

### Step 2: See Login Screen
You'll see the POS login form with three demo users available.

### Step 3: Choose Role and Login

#### Option A: Test as Superadmin
- **Username**: superadmin
- **Password**: pass123
- Click **Login**
- **Features**: Full access to everything (products, customers, reports, backup/restore)

#### Option B: Test as Admin
- **Username**: admin
- **Password**: pass123
- Click **Login**
- **Features**: All except backup/restore buttons

#### Option C: Test as Kasir (Cashier)
- **Username**: kasir
- **Password**: pass123
- Click **Login**
- **Features**: Only cart, products (read-only), installments, and checkout

---

## 📋 What You'll See

### After Login
Look at the top of the page - you'll see a colored badge with your role:
- 🔐 **Red Superadmin** - Full access
- 👨‍💼 **Yellow Admin** - Management access
- 💳 **Green Kasir** - Checkout only

### Feature Visibility

**Superadmin/Admin will see:**
- ✅ Pelanggan (Customers button)
- ✅ Supplier (Suppliers button)
- ✅ Kategori (Categories button)
- ✅ Cicilan Aktif (Active Installments)
- ✅ Backup (Superadmin only)
- ✅ Restore (Superadmin only)
- ✅ Export Sales
- ✅ Export Cicilan
- ✅ Product Management Card (Add/Edit/Delete)
- ✅ Logout

**Kasir will see:**
- ✅ Products (Read-only)
- ✅ Cicilan Aktif (View/Pay installments)
- ✅ Cart Management
- ✅ Checkout
- ✅ Logout
- ❌ No product editing tools
- ❌ No customer management
- ❌ No export buttons
- ❌ No backup/restore

---

## 🔐 Permission Tests

### Try These Actions

#### Test 1: Login as Kasir and Try to Edit a Product
1. Login as Kasir
2. Click the **Edit** button on any product
3. **Result**: Error message "Akses Ditolak - Role Kasir tidak dapat mengedit produk"

#### Test 2: Login as Kasir and Try to Export
1. Login as Kasir
2. Try to click "Export Sales" (it will be hidden)
3. **Result**: Button not visible for Kasir

#### Test 3: Login as Admin and Try to Backup
1. Login as Admin
2. Try to click "Backup" (it will be hidden)
3. **Result**: Button not visible for Admin

#### Test 4: Kasir Completes a Sale
1. Login as Kasir
2. Add items to cart
3. Click "Checkout"
4. Select customer and payment method
5. **Result**: Sale saved successfully (Kasir can checkout)

#### Test 5: Admin Creates a New Product
1. Login as Admin
2. Fill in product form (Name, Price, Stock, etc.)
3. Click "Tambah" (Add)
4. **Result**: Product added successfully (Admin can CRUD)

---

## 💾 Session Management

### Session Persists
- Your login session is saved in browser's localStorage
- Refresh the page → You stay logged in
- Logout → Session clears

### Logout Steps
1. Click **Logout** button in top right
2. Confirm dialog: "Ya, Logout"
3. Redirected to login screen
4. Session cleared from localStorage

### Clear Session Manually
Open browser Developer Tools (F12):
```javascript
// Type in Console:
localStorage.removeItem('pos_current_user_v1');
location.reload();
```

---

## 🎯 Use Cases

### Scenario 1: Restaurant with Multiple Staff
- **Owner (Superadmin)**: Manages inventory, staff access, backups
- **Manager (Admin)**: Manages products, customers, reviews reports
- **Cashier (Kasir)**: Only processes sales and collects payments

### Scenario 2: Retail Store
- **Owner (Superadmin)**: Full system access
- **Assistant Manager (Admin)**: Manages stock and inventory
- **Sales Staff (Kasir)**: Handles customer transactions only

### Scenario 3: Testing Scenarios
- **Test Superadmin**: Demo all features
- **Test Admin**: Verify CRUD without system management
- **Test Kasir**: Verify checkout-only access works

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Login fails | Verify spelling of username/password (case-sensitive) |
| Features not hiding | Refresh page with Ctrl+F5 (hard refresh) |
| Session lost | Check if localStorage is enabled in browser settings |
| Logout doesn't work | Click Logout button again, confirm in dialog |
| Can't see role badge | Check if you're logged in (look at top right) |
| Edit/Delete buttons visible for Kasir | Clear browser cache and hard refresh |

---

## 📊 Demo Data Flows

### Superadmin Dashboard
```
Login → See All Buttons → Manage Everything → Backup Data → Logout
```

### Admin Workflow
```
Login → View/Edit Products → Manage Customers → Export Reports → Checkout → Logout
```

### Kasir Workflow
```
Login → View Products → Add to Cart → Apply Discount → Checkout → Print Receipt → Logout
```

---

## 🔒 Security Notes

### For Development/Testing
- All demo users have password `pass123`
- This is for demonstration purposes only
- In production, use proper authentication (username/password on server)

### Best Practices
1. Change demo passwords in production
2. Implement server-side authentication (don't trust client-side)
3. Use HTTPS in production
4. Hash passwords before storing
5. Use JWT or session tokens
6. Implement rate limiting on login attempts

---

## 📱 Features Available by Role

### All Roles
```
✅ View Product List
✅ View Cart
✅ Checkout & Payment Processing
✅ Print Receipt (PDF)
✅ View Installments
```

### Admin & Superadmin Only
```
✅ Edit/Delete Products
✅ Manage Customers
✅ Manage Suppliers
✅ Manage Categories
✅ Export Data (CSV)
✅ View Reports & Charts
```

### Superadmin Only
```
✅ Backup All Data (JSON)
✅ Restore All Data (JSON)
```

---

## ✨ Next Steps

1. **Test All Roles**: Try logging in as each role
2. **Try Restricted Actions**: Attempt actions your role can't do
3. **Process Transactions**: Complete a checkout as Kasir
4. **Manage Data**: Add/edit products as Admin
5. **Backup Data**: Create backup as Superadmin

---

## 📞 Support

For issues or questions:
1. Check browser console (F12) for errors
2. Verify localStorage is enabled
3. Try a different browser
4. Clear cache and refresh (Ctrl+Shift+Delete)
5. Review RBAC.md documentation

---

**Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Testing
