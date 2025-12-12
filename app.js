// app.js - POS sederhana (vanilla JS)
const PRODUCTS_KEY = 'pos_products_v1';
const SALES_KEY = 'pos_sales_v1';

let products = [];
let cart = [];
let tenor = 1;

function formatIDR(v){ return 'Rp ' + Number(v).toLocaleString('id-ID'); }

function saveProducts(){ localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products)); }
function loadProducts(){
  const raw = localStorage.getItem(PRODUCTS_KEY);
  if(raw) products = JSON.parse(raw);
  else {
    products = [
      {id:1,name:'Nasi Goreng',price:25000,stock:20},
      {id:2,name:'Ayam Goreng',price:22000,stock:15},
      {id:3,name:'Es Teh',price:5000,stock:50},
      {id:4,name:'Kopi Tubruk',price:8000,stock:30}
    ];
    saveProducts();
  }
}

function saveSales(sales){ localStorage.setItem(SALES_KEY, JSON.stringify(sales)); }
function loadSales(){ return JSON.parse(localStorage.getItem(SALES_KEY)||'[]'); }

function renderProducts(filter=''){
  const list = document.getElementById('productList');
  list.innerHTML = '';
  products.forEach((p,idx)=>{
    if(filter && !p.name.toLowerCase().includes(filter.toLowerCase())) return;
    const el = document.createElement('div');
    el.className = 'list-group-item d-flex justify-content-between align-items-center';
    el.innerHTML = `
      <div>
        <div class="fw-bold">${p.name}</div>
        <small class="text-muted">${formatIDR(p.price)} — Stok: ${p.stock}</small>
      </div>
      <div>
        <button class="btn btn-sm btn-primary me-1" onclick="addToCart(${idx})">Tambah</button>
      </div>`;
    list.appendChild(el);
  });
}

function addProduct(){
  Swal.fire({
    title: 'Tambah Produk',
    html: `<input id="pName" class="swal2-input" placeholder="Nama">
           <input id="pPrice" class="swal2-input" type="number" placeholder="Harga">
           <input id="pStock" class="swal2-input" type="number" placeholder="Stok">`,
    preConfirm: ()=>{
      const name = document.getElementById('pName').value;
      const price = Number(document.getElementById('pPrice').value)||0;
      const stock = parseInt(document.getElementById('pStock').value)||0;
      if(!name) Swal.showValidationMessage('Nama wajib diisi');
      return {name,price,stock};
    }
  }).then(res=>{
    if(res.isConfirmed){
      const id = Date.now();
      products.push({id,name:res.value.name,price:res.value.price,stock:res.value.stock});
      saveProducts(); renderProducts(document.getElementById('searchInput').value);
      Swal.fire('Berhasil','Produk ditambahkan','success');
    }
  });
}

function addToCart(productIndex){
  const p = products[productIndex];
  if(p.stock<=0){ Swal.fire('Stok habis'); return; }
  p.stock--;
  const item = cart.find(c=>c.id===p.id);
  if(item) item.qty++; else cart.push({id:p.id,name:p.name,price:p.price,qty:1});
  saveProducts(); renderProducts(document.getElementById('searchInput').value); renderCart();
}

function renderCart(){
  const tbody = document.querySelector('#cartTable tbody');
  tbody.innerHTML = '';
  cart.forEach((c,idx)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.name}</td>
      <td>${formatIDR(c.price)}</td>
      <td>
        <div class="input-group input-group-sm">
          <button class="btn btn-outline-secondary" onclick="changeQty(${idx}, -1)">-</button>
          <input class="form-control text-center" style="width:50px" value="${c.qty}" readonly>
          <button class="btn btn-outline-secondary" onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </td>
      <td>${formatIDR(c.price*c.qty)}</td>
      <td><button class="btn btn-sm btn-danger" onclick="removeItem(${idx})">Hapus</button></td>`;
    tbody.appendChild(tr);
  });
  updatePayment();
}

function changeQty(idx, delta){
  const item = cart[idx];
  const prod = products.find(p=>p.id===item.id);
  if(delta>0){ if(prod.stock<=0){ Swal.fire('Stok tidak cukup'); return; } prod.stock--; item.qty++; }
  else { item.qty--; prod.stock++; if(item.qty<=0) cart.splice(idx,1); }
  saveProducts(); renderProducts(document.getElementById('searchInput').value); renderCart();
}

function removeItem(idx){
  const it = cart[idx];
  const prod = products.find(p=>p.id===it.id);
  prod.stock += it.qty;
  cart.splice(idx,1);
  saveProducts(); renderProducts(document.getElementById('searchInput').value); renderCart();
}

function calcTotal(){ return cart.reduce((a,c)=>a+c.price*c.qty,0); }

function updatePayment(){
  const method = document.getElementById('payMethod').value;
  const total = calcTotal();
  document.getElementById('creditBox').classList.toggle('d-none', method!=='credit');
  if(method==='credit'){
    const dp = Number(document.getElementById('dpInput').value||0);
    const principal = Math.max(0, total-dp);
    const bunga = 0.12/12; // contoh
    const totalKredit = principal + principal * bunga * tenor;
    const angsuran = Math.round(totalKredit/tenor);
    document.getElementById('totalLabel').textContent = `${formatIDR(total)} | Angsuran: ${formatIDR(angsuran)} x ${tenor} bln`;
  } else document.getElementById('totalLabel').textContent = formatIDR(total);
}

function renderTenor(){
  const box = document.getElementById('tenorBtns'); box.innerHTML='';
  [1,2,3,6,9,12].forEach(t=>{
    const btn = document.createElement('button');
    btn.className='btn btn-outline-secondary btn-sm me-1';
    btn.textContent = t+' bln';
    btn.onclick = ()=>{ tenor=t; updatePayment(); };
    box.appendChild(btn);
  });
}

function checkout(){
  const total = calcTotal();
  if(total<=0){ Swal.fire('Keranjang kosong'); return; }
  const method = document.getElementById('payMethod').value;
  if(method==='cash'){
    Swal.fire({
      title: 'Pembayaran',
      html: `<p>Total: <b>${formatIDR(total)}</b></p><input id="payAmount" class="swal2-input" type="number" placeholder="Masukkan jumlah dibayar">`,
      preConfirm: ()=>{
        const paid = Number(document.getElementById('payAmount').value||0);
        if(paid < total) Swal.showValidationMessage('Jumlah bayar kurang');
        return paid;
      }
    }).then(r=>{
      if(r.isConfirmed){
        const paid = r.value; const change = paid - total;
        saveSale(total, method, paid, change);
        Swal.fire('Berhasil', `Kembali: ${formatIDR(change)}`,'success').then(()=>{
          cart = []; renderCart(); renderProducts(document.getElementById('searchInput').value);
        });
      }
    });
  } else {
    Swal.fire({
      title: 'Konfirmasi Transaksi',
      text: `Total ${formatIDR(total)} - Metode: ${method}`,
      icon: 'question', showCancelButton:true
    }).then(r=>{
      if(r.isConfirmed){ saveSale(total, method, total, 0); cart=[]; renderCart(); renderProducts(document.getElementById('searchInput').value); Swal.fire('Selesai','Transaksi tersimpan','success'); }
    });
  }
}

function saveSale(total, method, paid, change){
  const sales = loadSales();
  const sale = {id:Date.now(), items:cart.map(i=>({name:i.name,price:i.price,qty:i.qty})), total, method, paid, change, date:new Date().toISOString()};
  sales.unshift(sale); saveSales(sales);
  printReceipt(sale);
}

function printReceipt(sale){
  const w = window.open('','_blank','width=400,height=600');
  const html = `
    <html><head><title>Struk</title><style>body{font-family:sans-serif;padding:10px}table{width:100%;border-collapse:collapse}td{padding:4px}</style></head>
    <body>
      <h4>STRUK PENJUALAN</h4>
      <div>${new Date(sale.date).toLocaleString()}</div>
      <hr>
      <table>
        ${sale.items.map(it=>`<tr><td>${it.name} x${it.qty}</td><td style="text-align:right">${formatIDR(it.price*it.qty)}</td></tr>`).join('')}
      </table>
      <hr>
      <div>Total: <b>${formatIDR(sale.total)}</b></div>
      <div>Bayar: ${formatIDR(sale.paid)}</div>
      <div>Kembali: ${formatIDR(sale.change)}</div>
      <div>Metode: ${sale.method}</div>
      <hr>
      <div>Terima kasih!</div>
    </body></html>`;
  w.document.write(html); w.document.close();
  w.focus();
  setTimeout(()=>{ w.print(); /* w.close(); */ }, 300);
}

function showHistory(){
  const modalEl = document.getElementById('historyModal');
  const bs = new bootstrap.Modal(modalEl);
  const list = loadSales();
  const container = document.getElementById('historyList');
  container.innerHTML = '';
  if(list.length===0) container.innerHTML = '<div class="text-muted">Belum ada transaksi</div>';
  list.forEach(s=>{
    const el = document.createElement('div'); el.className='mb-2 border p-2';
    el.innerHTML = `<div class="d-flex justify-content-between"><div><b>${new Date(s.date).toLocaleString()}</b><div class="small text-muted">${s.method}</div></div><div><b>${formatIDR(s.total)}</b></div></div>`;
    container.appendChild(el);
  });
  bs.show();
}

// init
document.addEventListener('DOMContentLoaded', ()=>{
  loadProducts(); renderProducts();
  document.getElementById('btnAddProduct').onclick = addProduct;
  document.getElementById('searchInput').oninput = (e)=> renderProducts(e.target.value);
  document.getElementById('clearSearch').onclick = ()=>{ document.getElementById('searchInput').value=''; renderProducts(); };
  document.getElementById('btnClearCart').onclick = ()=>{ if(cart.length===0) return; Swal.fire({title:'Kosongkan keranjang?',showCancelButton:true}).then(r=>{ if(r.isConfirmed){ cart=[]; renderCart(); loadProducts(); renderProducts(); }}); };
  const payMethod = document.getElementById('payMethod');
  ['cash','transfer','credit'].forEach(m=>{ const opt=document.createElement('option'); opt.value=m; opt.textContent=m; payMethod.appendChild(opt); });
  payMethod.onchange = updatePayment;
  document.getElementById('dpInput').oninput = updatePayment;
  document.getElementById('btnCheckout').onclick = checkout;
  document.getElementById('btnHistory').onclick = showHistory;
  renderTenor();
  document.getElementById('btnHistory').addEventListener('click', showHistory);
});
