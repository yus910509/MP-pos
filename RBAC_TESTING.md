# RBAC Testing Scenarios

## Test Environment Setup
- Browser: Chrome, Firefox, or Safari (latest version)
- Clear cache before starting tests (Ctrl+Shift+Delete)
- Open Developer Tools (F12) to watch for errors
- Test in both normal and incognito/private mode

---

## Test Suite 1: Login & Authentication

### TC1.1: Superadmin Login
**Steps:**
1. Open index.html
2. Select "Superadmin (superadmin)" from dropdown
3. Enter password: `pass123`
4. Click "Login"

**Expected Result:**
- ✅ Login screen disappears
- ✅ Main POS interface loads
- ✅ Red badge "🔐 Superadmin" appears in top right
- ✅ All buttons visible (Pelanggan, Supplier, Kategori, Cicilan Aktif, Backup, Restore, Export, Logout)
- ✅ Product management card visible

### TC1.2: Admin Login
**Steps:**
1. Open index.html
2. Select "Admin (admin)" from dropdown
3. Enter password: `pass123`
4. Click "Login"

**Expected Result:**
- ✅ Yellow badge "👨‍💼 Admin" appears
- ✅ All buttons visible EXCEPT "Backup" and "Restore" buttons
- ✅ Product management card visible
- ✅ Customer/Supplier/Category buttons visible

### TC1.3: Kasir Login
**Steps:**
1. Open index.html
2. Select "Kasir (kasir)" from dropdown
3. Enter password: `pass123`
4. Click "Login"

**Expected Result:**
- ✅ Green badge "💳 Kasir" appears
- ✅ Product list visible (read-only)
- ✅ Cart visible
- ✅ Checkout button visible
- ✅ Cicilan Aktif button visible
- ✅ Missing buttons: Pelanggan, Supplier, Kategori, Backup, Restore, Export Cicilan
- ✅ Missing: Product form/management card
- ✅ Cicilan Aktif button visible

### TC1.4: Invalid Login
**Steps:**
1. Open index.html
2. Select "Superadmin (superadmin)" from dropdown
3. Enter password: `wrongpassword`
4. Click "Login"

**Expected Result:**
- ✅ Error alert appears: "Login Gagal - Username atau password salah"
- ✅ Login screen remains visible
- ✅ User can retry login

### TC1.5: Logout
**Steps:**
1. Login as any user
2. Click "Logout" button (top right)
3. Confirm "Ya, Logout" in dialog

**Expected Result:**
- ✅ Session cleared from localStorage
- ✅ Page reloads
- ✅ Login screen appears
- ✅ Session key deleted: `localStorage.getItem('pos_current_user_v1')` returns null

---

## Test Suite 2: Session Persistence

### TC2.1: Session Persists on Page Refresh
**Steps:**
1. Login as Admin
2. Verify badge and buttons display correctly
3. Press F5 to refresh page
4. Wait for page to fully load

**Expected Result:**
- ✅ User remains logged in
- ✅ Badge still shows "👨‍💼 Admin"
- ✅ No login screen appears
- ✅ All previous data/state intact

### TC2.2: Session in Private/Incognito Mode
**Steps:**
1. Open Private/Incognito window
2. Open index.html
3. Login as Kasir
4. Close and reopen private window
5. Open index.html

**Expected Result:**
- ✅ Private window clears localStorage on close
- ✅ Login screen reappears on reopen
- ✅ Previous session not restored

---

## Test Suite 3: Superadmin Permissions

### TC3.1: Superadmin Can Add Product
**Steps:**
1. Login as Superadmin
2. Fill product form: Name="Test Product", Price=50000, Stock=10
3. Click "Tambah" button

**Expected Result:**
- ✅ Product form submits successfully
- ✅ Success message appears: "Tersimpan - Produk 'Test Product' ditambahkan"
- ✅ Product appears in product list
- ✅ Form clears for next entry

### TC3.2: Superadmin Can Edit Product
**Steps:**
1. Login as Superadmin
2. Click Edit button on any product
3. Change product details
4. Click "OK Simpan"

**Expected Result:**
- ✅ Form populates with product data
- ✅ Button changes from "Tambah" to "OK Simpan"
- ✅ Changes saved to product list
- ✅ Success message shows update

### TC3.3: Superadmin Can Delete Product
**Steps:**
1. Login as Superadmin
2. Click Delete button on a product (one without transactions)
3. Confirm "Ya, Hapus"

**Expected Result:**
- ✅ Delete warning appears
- ✅ Product removed from list after confirmation
- ✅ Success message appears
- ✅ Data persists in localStorage

### TC3.4: Superadmin Can Manage Customers
**Steps:**
1. Login as Superadmin
2. Click "Pelanggan" button
3. Enter customer name and click "Tambah"

**Expected Result:**
- ✅ Modal opens with customer form
- ✅ Add form contains all fields (name, type, member code, discount, phone, email, address)
- ✅ Customer added successfully
- ✅ List updates in modal

### TC3.5: Superadmin Can Backup Data
**Steps:**
1. Login as Superadmin
2. Click "Backup" button

**Expected Result:**
- ✅ File download starts (backup-pos-[timestamp].json)
- ✅ JSON file contains all data keys: products, sales, customers, suppliers, categories, installments
- ✅ Backup timestamp included

### TC3.6: Superadmin Can Restore Data
**Steps:**
1. Login as Superadmin
2. Click "Restore" button
3. Select a valid backup JSON file
4. Wait for restore confirmation

**Expected Result:**
- ✅ File picker opens
- ✅ Restore processes the file
- ✅ Success message: "Restore berhasil"
- ✅ Previous data state restored

---

## Test Suite 4: Admin Permissions

### TC4.1: Admin Can Perform CRUD Operations
**Steps:**
1. Login as Admin
2. Add a product
3. Edit the product
4. Delete the product (if no transactions)

**Expected Result:**
- ✅ All CRUD operations work without errors
- ✅ No "Akses Ditolak" messages appear

### TC4.2: Admin Cannot Access Backup
**Steps:**
1. Login as Admin
2. Look for "Backup" button (should be hidden)
3. Try to access in browser console: $('btnBackup').style.display

**Expected Result:**
- ✅ Backup button is not visible on page
- ✅ Button display property is 'none'
- ✅ No backup functionality accessible

### TC4.3: Admin Cannot Access Restore
**Steps:**
1. Login as Admin
2. Look for "Restore" button (should be hidden)
3. Try to click where button should be

**Expected Result:**
- ✅ Restore button is not visible on page
- ✅ No restore functionality accessible

### TC4.4: Admin Can Export Sales
**Steps:**
1. Login as Admin
2. Click "Export Sales" button

**Expected Result:**
- ✅ CSV file downloads: sales.csv
- ✅ File contains sales data with headers: id, date, customer, total
- ✅ All sales records included in export

---

## Test Suite 5: Kasir Permissions

### TC5.1: Kasir Cannot Edit Product
**Steps:**
1. Login as Kasir
2. Product list visible
3. Look for Edit button on products (should be hidden)
4. Try clicking where edit button would be

**Expected Result:**
- ✅ Edit buttons completely hidden
- ✅ Product row has no edit functionality
- ✅ Product form card is not visible

### TC5.2: Kasir Cannot Delete Product
**Steps:**
1. Login as Kasir
2. Product list visible
3. Look for Delete button (should be hidden)

**Expected Result:**
- ✅ Delete buttons completely hidden
- ✅ Only "Add to cart" button visible
- ✅ No delete functionality accessible

### TC5.3: Kasir Cannot Access Customer Management
**Steps:**
1. Login as Kasir
2. Look for "Pelanggan" button

**Expected Result:**
- ✅ "Pelanggan" button is not visible
- ✅ Button display property is 'none'

### TC5.4: Kasir Cannot Export Data
**Steps:**
1. Login as Kasir
2. Look for "Export Sales" and "Export Cicilan" buttons

**Expected Result:**
- ✅ Both export buttons are not visible
- ✅ No CSV export functionality accessible

### TC5.5: Kasir Cannot Backup Data
**Steps:**
1. Login as Kasir
2. Look for "Backup" button

**Expected Result:**
- ✅ Backup button is not visible

### TC5.6: Kasir Can Add Items to Cart
**Steps:**
1. Login as Kasir
2. Click "Add to cart" (cart icon) on any product
3. Verify cart updates

**Expected Result:**
- ✅ Product added to cart
- ✅ Cart table updates
- ✅ Item quantity, price, total visible
- ✅ Remove button available

### TC5.7: Kasir Can Checkout
**Steps:**
1. Login as Kasir
2. Add 1-2 items to cart
3. Click "Checkout"
4. Select customer (optional)
5. Select payment method: "Cash"
6. Click checkout

**Expected Result:**
- ✅ Checkout form appears
- ✅ Customer selector available
- ✅ Payment method options: Cash, Transfer, Credit
- ✅ Total calculated correctly
- ✅ Transaction completed
- ✅ PDF receipt generated
- ✅ Cart cleared after checkout
- ✅ Success message appears

---

## Test Suite 6: Access Denial

### TC6.1: Kasir Attempt to Edit Product (Direct)
**Steps:**
1. Login as Kasir
2. Open browser console (F12)
3. Type: `editProduct('P1001')`
4. Press Enter

**Expected Result:**
- ✅ Error alert appears: "Akses Ditolak - Role Kasir tidak dapat mengedit produk"
- ✅ Product form does not populate
- ✅ Error timer: 1.5 seconds

### TC6.2: Kasir Attempt to Delete Product
**Steps:**
1. Login as Kasir
2. Open console
3. Type: `deleteProduct('P1001')`

**Expected Result:**
- ✅ Error alert: "Akses Ditolak - Role Kasir tidak dapat menghapus produk"
- ✅ Product remains in list

### TC6.3: Kasir Attempt to Add Product
**Steps:**
1. Login as Kasir
2. Try to interact with product form (hidden)
3. Open console: `$('productForm').addEventListener('submit', ...)`

**Expected Result:**
- ✅ Product form element hidden (display: none)
- ✅ No form interaction possible

### TC6.4: Kasir Attempt to Open Customer List
**Steps:**
1. Login as Kasir
2. Open console
3. Type: `openListModal('customers')`

**Expected Result:**
- ✅ Error alert: "Akses Ditolak - Role Kasir tidak dapat mengakses CRUD"
- ✅ Modal does not appear

### TC6.5: Admin Attempt to Export Installments
**Steps:**
1. Login as Admin (NOT SUPERADMIN)
2. Create some installment records
3. Click "Export Cicilan" button

**Expected Result:**
- ✅ For Admin: Export works (permission allowed)
- ✅ CSV file downloads with installment data

### TC6.6: Kasir Attempt to Export Installments
**Steps:**
1. Login as Kasir
2. Try to click "Export Cicilan" button

**Expected Result:**
- ✅ Button not visible (hidden by applyRoleBasedAccess)

---

## Test Suite 7: Data Integrity

### TC7.1: Data Persists After Role Switch
**Steps:**
1. Login as Superadmin
2. Add a product: "Test Product", Price=10000
3. Logout
4. Login as Admin
5. Check product list

**Expected Result:**
- ✅ "Test Product" appears in list for Admin
- ✅ Data persists across role changes
- ✅ localStorage shows product in pos_products_v1

### TC7.2: Cart Data Persists
**Steps:**
1. Login as Kasir
2. Add item to cart
3. Verify cart shows item
4. Refresh page (F5)

**Expected Result:**
- ✅ Session persists
- ✅ Cart state might clear (depends on implementation)
- ✅ Page loads with user still logged in as Kasir

### TC7.3: Installments Visible to All Authenticated Users
**Steps:**
1. Create installment as Superadmin/Admin
2. Logout and login as Kasir
3. Click "Cicilan Aktif"

**Expected Result:**
- ✅ Kasir can view installments
- ✅ Kasir can see payment details
- ✅ Kasir can make installment payments

---

## Test Suite 8: Edge Cases

### TC8.1: Login with Empty Fields
**Steps:**
1. Leave username dropdown blank
2. Leave password empty
3. Click "Login"

**Expected Result:**
- ✅ Browser validation prevents submission
- ✅ Error message (browser default)

### TC8.2: Rapid Role Switching
**Steps:**
1. Login as Superadmin
2. Immediately click Logout
3. During logout dialog, click somewhere
4. Confirm Logout
5. Login as Kasir

**Expected Result:**
- ✅ Session properly cleared
- ✅ No ghost data from previous role
- ✅ Kasir interface correct

### TC8.3: Multiple Browser Tabs
**Steps:**
1. Login as Admin in Tab A
2. Open Tab B with same index.html
3. Logout in Tab B
4. Switch to Tab A

**Expected Result:**
- ✅ Tab A still shows logged in (localStorage is shared)
- ✅ Tab A still has session until refresh
- ✅ Refresh Tab A → Login screen appears (session was deleted)

### TC8.4: localStorage Disabled
**Steps:**
1. Disable localStorage in browser settings
2. Try to login

**Expected Result:**
- ✅ Session not saved
- ✅ Page refresh returns to login
- ✅ Application still functions (no error)

---

## Test Suite 9: UI/UX

### TC9.1: Badge Display
**Steps:**
1. Login as each role
2. Observe badge in header

**Expected Result:**
- ✅ Superadmin: "🔐 Superadmin" (Red)
- ✅ Admin: "👨‍💼 Admin" (Yellow/Orange)
- ✅ Kasir: "💳 Kasir" (Green)
- ✅ Badge clearly visible
- ✅ Text readable on background

### TC9.2: Button Visibility
**Steps:**
1. Login as Superadmin → Count visible buttons
2. Logout, login as Admin → Count visible buttons
3. Logout, login as Kasir → Count visible buttons

**Expected Result:**
- ✅ Superadmin: 9+ buttons visible
- ✅ Admin: 7+ buttons visible (no Backup/Restore)
- ✅ Kasir: 3 buttons visible (Cicilan, Export Sales hidden, Logout, others)

### TC9.3: Form Visibility
**Steps:**
1. Login as Superadmin
2. Product management form visible
3. Logout, login as Kasir
4. Check for product form

**Expected Result:**
- ✅ Superadmin: Form visible, inputs editable
- ✅ Kasir: Form completely hidden

### TC9.4: Error Message Quality
**Steps:**
1. Login as Kasir
2. Try to edit/delete/add product via console or buttons
3. Observe error message

**Expected Result:**
- ✅ Messages are clear and in Indonesian
- ✅ Specify what action failed and why
- ✅ Icon indicates error (red)
- ✅ Message disappears after timer

---

## Test Suite 10: Performance

### TC10.1: Login Response Time
**Steps:**
1. Open Developer Tools (F12)
2. Go to Performance tab
3. Login and record

**Expected Result:**
- ✅ Login validation: < 10ms
- ✅ Session storage: < 5ms
- ✅ UI show/hide: < 1ms
- ✅ Total: < 20ms

### TC10.2: Permission Check Performance
**Steps:**
1. Open console
2. Time a CRUD function call

**Expected Result:**
- ✅ Permission check: < 1ms
- ✅ Does not impact UI responsiveness

### TC10.3: Button Visibility Update
**Steps:**
1. Time the applyRoleBasedAccess() function

**Expected Result:**
- ✅ Page load time increase: < 2ms
- ✅ No visible lag on page load

---

## Test Results Summary

### Checklist for Completion

**Login Tests:**
- [ ] Superadmin login works
- [ ] Admin login works
- [ ] Kasir login works
- [ ] Invalid login shows error
- [ ] Logout works

**Permission Tests:**
- [ ] Superadmin: Full access
- [ ] Admin: No backup/restore
- [ ] Kasir: CRUD blocked
- [ ] Kasir: Export blocked
- [ ] Error messages display

**UI Visibility Tests:**
- [ ] Superadmin sees all buttons
- [ ] Admin missing Backup/Restore
- [ ] Kasir missing CRUD buttons
- [ ] Product form hidden for Kasir
- [ ] Role badge displays correctly

**Data Tests:**
- [ ] Data persists across sessions
- [ ] Data persists across role changes
- [ ] localStorage contains correct keys
- [ ] Checkout creates sales record

**Edge Cases:**
- [ ] Empty form submission handled
- [ ] Multiple tabs synchronized
- [ ] Rapid logout/login works
- [ ] Performance acceptable

---

## Sign-Off

**Tester Name**: ________________  
**Date**: ________________  
**All Tests Passed**: ☐ Yes ☐ No  
**Issues Found**: ________________  
**Notes**: ________________  

---

**Testing Date**: 2024  
**Version**: 1.0  
**Status**: Ready for UAT
