"use strict";

const field = id => document.getElementById(id);
const ledgerKey = "booking-ledger-v1";
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
let payments = [];
try {
  const saved = JSON.parse(sessionStorage.getItem(ledgerKey) || "[]");
  if (Array.isArray(saved)) payments = saved.filter(p => p && Number.isSafeInteger(p.cents) && p.cents > 0);
} catch {
  field("matches").textContent = "Storage unavailable. Keep this tab open.";
}

function save(next) {
  try {
    sessionStorage.setItem(ledgerKey, JSON.stringify(next));
  } catch {
    alert("Could not save the change. Check your browser storage settings.");
    return false;
  }
  payments = next;
  render();
  return true;
}

function render() {
  const term = field("search").value.trim().toLowerCase();
  const method = field("filterMethod").value;
  const visible = payments.filter(p =>
    (method === "All" || p.method === method) &&
    [p.paymentId, p.bookingId].some(id => String(id).toLowerCase().includes(term)));
  const body = field("paymentTable");
  body.replaceChildren();
  let sum = 0, highest = 0;
  for (const p of visible) {
    sum += p.cents;
    highest = Math.max(highest, p.cents);
    const row = body.insertRow();
    for (const value of [p.paymentId, p.bookingId, money.format(p.cents / 100), p.method, p.date]) {
      row.insertCell().textContent = value;
    }
    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", "Delete payment " + p.paymentId);
    remove.onclick = () => {
      if (confirm("Delete payment " + p.paymentId + "?")) save(payments.filter(item => item !== p));
    };
    row.insertCell().append(remove);
  }
  field("matches").textContent = visible.length + " of " + payments.length + " payments · Totals follow the filters";
  field("revenue").textContent = money.format(sum / 100);
  field("paymentsCount").textContent = visible.length;
  field("highestPayment").textContent = money.format(highest / 100);
  field("averagePayment").textContent = money.format(visible.length ? sum / visible.length / 100 : 0);
}

field("paymentForm").addEventListener("submit", event => {
  event.preventDefault();
  const value = key => field(key).value.trim();
  const cents = Math.round(Number(value("amount")) * 100);
  const paymentId = value("paymentId");
  if (!Number.isSafeInteger(cents) || cents <= 0) return alert("Enter a positive payment amount.");
  if (payments.some(p => p.paymentId.toLowerCase() === paymentId.toLowerCase())) {
    return alert("Payment ID already exists.");
  }
  const record = { paymentId, bookingId: value("bookingId"), cents, date: value("date"), method: value("method") };
  if (save([record, ...payments])) event.target.reset();
});
field("search").addEventListener("input", render);
field("filterMethod").addEventListener("change", render);
render();
