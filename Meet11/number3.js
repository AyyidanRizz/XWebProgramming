let shoppingCart = [];

function addProduct(name, price) {
  shoppingCart.push({ name: name, price: price });
  console.log(`"${name}" (Rp${price}) berhasil ditambahkan ke keranjang.`);
}

function removeProduct(name) {
  const index = shoppingCart.findIndex(item => item.name.toLowerCase() === name.toLowerCase());
  
  if (index !== -1) {
    let removed = shoppingCart.splice(index, 1);
    console.log(`"${removed[0].name}" berhasil dihapus dari keranjang.`);
  } else {
    console.log(`Produk "${name}" tidak ditemukan di keranjang.`);
  }
}

function calculateTotal() {
  let total = 0;
  for (let i = 0; i < shoppingCart.length; i++) {
    total += shoppingCart[i].price;
  }
  return total;
}

addProduct("Keyboard", 250000);
addProduct("Mouse", 120000);
addProduct("Monitor", 1500000);

console.log("Isi Keranjang:", shoppingCart);
console.log("Total Harga: Rp" + calculateTotal());

removeProduct("Mouse");
console.log("Total Harga setelah dihapus: Rp" + calculateTotal());