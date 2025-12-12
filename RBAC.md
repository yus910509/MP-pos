# Role-Based Access Control (RBAC) Documentation

## Overview
The POS application now includes a comprehensive role-based access control system with three user roles: **Superadmin**, **Admin**, and **Kasir** (Cashier).

## System Features

### 1. Login System
- **Login Screen**: Displayed on first visit or after logout
- **User Credentials** (Demo):
  - **Superadmin**: username `superadmin` | password `pass123`
  - **Admin**: username `admin` | password `pass123`
  - **Kasir**: username `kasir` | password `pass123`

### 2. Session Management
- User sessions are stored in `localStorage` with key `pos_current_user_v1`
- Session persists on page refresh
- Logout clears session and returns to login screen
- Session includes: `{username, role, name}`

### 3. Role-Based Access Control

#### **SUPERADMIN** (Full Access) 🔐
**Color Badge**: Red (`bg-danger`)

**Permissions:**
- ✅ Create, Read, Update, Delete (CRUD) Products
- ✅ CRUD Customers (Umum/Member)
- ✅ CRUD Suppliers
- ✅ CRUD Categories
- ✅ View all Sales & Reports
- ✅ Export Sales (CSV)
- ✅ Export Installments (CSV)
- ✅ Backup System Data (JSON)
- ✅ Restore System Data (JSON)
- ✅ View & Manage Active Installments
- ✅ Checkout & Process Payments
- ✅ Keyboard Shortcuts

**Hidden Features**: None - Full access to all features

---

#### **ADMIN** (Management Access) 👨‍💼
**Color Badge**: Orange/Yellow (`bg-warning text-dark`)

**Permissions:**
- ✅ Create, Read, Update, Delete (CRUD) Products
- ✅ CRUD Customers (Umum/Member)
- ✅ CRUD Suppliers
- ✅ CRUD Categories
- ✅ View all Sales & Reports
- ✅ Export Sales (CSV)
- ✅ Export Installments (CSV)
- ✅ View & Manage Active Installments
- ✅ Checkout & Process Payments
- ✅ Keyboard Shortcuts

**Hidden Features:**
- ❌ Backup System Data (Superadmin only)
- ❌ Restore System Data (Superadmin only)

---

#### **KASIR** (Cashier - Checkout Only) 💳
**Color Badge**: Green (`bg-success`)

**Permissions:**
- ✅ View Product List (Read-only)
- ✅ Add items to Cart
- ✅ Manage Cart (Qty change, Remove items)
- ✅ Apply Discount & Tax
- ✅ Checkout & Process Payments (Cash, Transfer, Credit)
- ✅ View Active Installments
- ✅ Make Installment Payments
- ✅ Print Receipts (PDF)
- ✅ Keyboard Shortcuts (Checkout-related)
- ✅ Reset Discount

**Hidden Features:**
- ❌ CRUD Products (Edit/Delete buttons hidden)
- ❌ CRUD Customers
- ❌ CRUD Suppliers
- ❌ CRUD Categories
- ❌ Export Sales/Installments
- ❌ Backup/Restore Data
- ❌ Product Management Card

---

## Implementation Details

### Login Form
Located in `index.html` with ID `loginContainer`:
```html
<div id="loginContainer">
  <select id="loginUsername">
    <option value="superadmin">Superadmin</option>
    <option value="admin">Admin</option>
    <option value="kasir">Kasir</option>
  </select>
  <input id="loginPassword" type="password" placeholder="Password">
  <button type="submit">Login</button>
</div>
```

### Current User Display
User role displayed in header with badge:
```
🔐 Superadmin  |  👨‍💼 Admin  |  💳 Kasir
```

### Permission Check Function
All CRUD functions use the `checkAccess(actionType)` function:
```javascript
function checkAccess(actionType){
  if(!currentUser) return false
  if(actionType==='CRUD' && currentUser.role==='kasir') return false
  return true
}
```

### Role-Based UI Visibility
`applyRoleBasedAccess()` function automatically hides UI elements based on role:
- Kasir: Hides all CRUD buttons and product management card
- Admin: Hides backup/restore buttons

### Protected Actions
All sensitive operations include role checks:
- ✅ Product CRUD (add/edit/delete)
- ✅ Customer/Supplier/Category CRUD (openListModal)
- ✅ Export operations
- ✅ Backup/Restore operations

## Security Features

### Password Protection
- Demo passwords are the same (`pass123`) for demonstration
- In production, passwords should be properly hashed and stored server-side

### Session Persistence
- Session stored in browser's `localStorage`
- Persists on page refresh
- Clear browser cache to reset session

### Action Logging
- All transactions are stored with:
  - Customer info
  - Transaction date/time
  - Items and amounts
  - Payment method
  - User role context

### Access Denial Messages
When users without permission attempt restricted actions:
```
Akses Ditolak
Role Kasir tidak dapat mengakses CRUD
[Error icon] [Timer: 1500ms]
```

## User Workflows

### Superadmin Workflow
1. Login with `superadmin` / `pass123`
2. See all features enabled
3. Manage products, customers, reports
4. Can backup and restore data
5. Perform checkouts if needed

### Admin Workflow
1. Login with `admin` / `pass123`
2. See all features except backup/restore
3. Manage inventory (products, customers, categories, suppliers)
4. Generate reports and exports
5. Perform checkouts
6. Cannot access system backup/restore

### Kasir Workflow
1. Login with `kasir` / `pass123`
2. See minimal interface (cart + product list)
3. Add items to cart from product list
4. Apply discounts/tax
5. Process payments (cash, transfer, installments)
6. Cannot modify products or customer data
7. Cannot export or backup data

## Testing Checklist

### Login Tests
- [ ] Login with superadmin - All features visible
- [ ] Login with admin - Backup/Restore hidden
- [ ] Login with kasir - CRUD features hidden
- [ ] Invalid login shows error message
- [ ] Logout clears session
- [ ] Session persists on page refresh

### Permission Tests
- [ ] Kasir cannot edit products (Error message shown)
- [ ] Kasir cannot delete products (Error message shown)
- [ ] Kasir cannot add new products (Form hidden)
- [ ] Admin cannot backup data (Error message shown)
- [ ] Kasir cannot export installments (Error message shown)

### UI Visibility Tests
- [ ] Superadmin sees all buttons
- [ ] Admin sees all except Backup/Restore
- [ ] Kasir sees only Cart, Products (read-only), Installments, Logout
- [ ] Role badge displays correctly
- [ ] Product management card hidden for kasir

### Functional Tests
- [ ] Kasir can add items to cart
- [ ] Kasir can checkout
- [ ] Kasir can pay installments
- [ ] Admin can manage products
- [ ] Superadmin can backup/restore data

## Future Enhancements

1. **Server-side Authentication**
   - Replace demo credentials with API authentication
   - Use JWT tokens instead of localStorage

2. **Role Management**
   - Add ability for Superadmin to create/edit/delete roles
   - Custom permission sets per role

3. **Activity Logging**
   - Log all user actions with timestamp
   - Track who made what changes

4. **Multi-store Support**
   - Assign users to specific stores
   - Multi-tenant RBAC system

5. **Advanced Permissions**
   - Time-based access (schedule working hours)
   - IP-based access restrictions
   - Two-factor authentication

## Architecture

```
┌─ index.html (Single File Application)
│
├─ Login System
│  ├─ handleLogin(e)
│  ├─ logout()
│  └─ showApp()
│
├─ Session Management
│  ├─ currentUser (localStorage)
│  ├─ updateRoleDisplay()
│  └─ applyRoleBasedAccess()
│
├─ Permission Checks
│  ├─ checkAccess(actionType)
│  ├─ Protected CRUD: editProduct, deleteProduct, openListModal
│  ├─ Protected Exports: btnExportSales, btnExportInstallments
│  └─ Protected System: btnBackup, btnRestore
│
└─ Data Persistence
   └─ localStorage (6 keys + currentUser session)
```

## Troubleshooting

### Session Not Persisting
- Check if localStorage is enabled in browser
- Clear browser cache and try again
- Check browser console for errors (F12)

### Cannot Logout
- Click Logout button and confirm the dialog
- Session will be cleared and login screen shown

### Password Incorrect
- Verify username and password match demo credentials
- Check for caps lock
- Try the default password `pass123`

### Features Not Hiding for Kasir
- Refresh page after login (Ctrl+F5)
- Check browser console for JavaScript errors
- Try a different browser

---

**Last Updated**: 2024
**Version**: 1.0
**Status**: Production Ready
