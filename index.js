const prices = { coke: 10, munch: 20, kitkat: 15, dairy: 25, pepsi: 30, Lays: 25 };
const stock = { coke: 10, munch: 10, kitkat: 10, dairy: 10, pepsi: 10, Lays: 10 };
const qty = { coke: 0, munch: 0, kitkat: 0, dairy: 0, pepsi: 0, Lays: 0 };
let cart = {};
let grandTotal = 0;
function increment(item) {
  if (qty[item] < stock[item]) {
    qty[item]++;
    document.getElementById(`qty-${item}`).innerText = qty[item];
  } else {
    document.getElementById("message").innerText = `No more stock for ${item.toUpperCase()}`;
  }
}
function decrement(item) {
  if (qty[item] > 0) {
    qty[item]--;
    document.getElementById(`qty-${item}`).innerText = qty[item];
  }
}
function buyItem(item) {
  if (qty[item] <= 0) {
    document.getElementById("message").innerText = `Please select at least 1 ${item}`;
    return;
  }
  if (!cart[item]) {
    cart[item] = 0;
  }
  cart[item] += qty[item];
  grandTotal += qty[item] * prices[item];
  document.getElementById(`stock-${item}`).innerText = stock[item] - cart[item];
  document.getElementById("message").innerText = `You selected:\n${Object.keys(cart)
    .map(k => `${cart[k]} ${k}(s)`)
    .join(", ")}\nGrand Total: ₹${grandTotal}`;
  document.getElementById("payment-section").style.display = "block";
  document.getElementById("gpay-section").style.display = "none";
  qty[item] = 0;
  document.getElementById(`qty-${item}`).innerText = 0;
}
function makePayment() {
  const mode = document.getElementById("payment").value;
  if (mode === "cash") {
    completePurchase(mode);
  } else if (mode === "gpay") {
    document.getElementById("gpay-section").style.display = "block";
    document.getElementById("message").innerText = "";
  } else {
    document.getElementById("message").innerText = "Invalid payment method. Please select again.";
  }
}
function verifyPin() {
  const pin = document.getElementById("pin").value;
  if (pin.length !== 6) {
    alert("PIN must be 6 digits.");
    return;
  }
  if (pin !== "243524") {
    alert("Incorrect PIN! Please enter correct PIN!!");
    return;
  }
  completePurchase("GPAY");
}
function completePurchase(mode = "CASH") {
  Object.keys(cart).forEach(item => {
    stock[item] -= cart[item];
    document.getElementById(`stock-${item}`).innerText = stock[item];
  });
  let billSummary = Object.keys(cart)
    .map(item => `Item: ${item.toUpperCase()}, Quantity: ${cart[item]}, Price per item: ₹${prices[item]}, Total: ₹${cart[item] * prices[item]}`)
    .join("\n");
  alert(`Payment successful! \n${billSummary}\nGrand Total: ₹${grandTotal}\nPayment Mode: ${mode}`);
  document.getElementById("bill-section").innerHTML += `
    <div style="border:1px solid #ccc; padding:10px; margin:10px 0; border-radius:10px;">
      <h3>Bill Summary</h3>
      ${Object.keys(cart)
        .map(item => `<p><b>Item:</b> ${item.toUpperCase()}, <b>Qty:</b> ${cart[item]}, <b>Price:</b> ₹${prices[item]}, <b>Total:</b> ₹${cart[item]*prices[item]}</p>`)
        .join("")}
      <p><b>Grand Total:</b> <span style="color:green; font-weight:bold;">₹${grandTotal}</span></p>
      <p><b>Payment Mode:</b> ${mode}</p>
    </div>
  `;
  cart = {};
  grandTotal = 0;
  document.getElementById("payment-section").style.display = "none";
  document.getElementById("gpay-section").style.display = "none";
  document.getElementById("pin").value = "";
  document.getElementById("message").innerText = "";
}
