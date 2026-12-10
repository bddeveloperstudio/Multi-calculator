tabs.onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  document.querySelectorAll(".tabs button").forEach((x) => x.classList.remove("active"));
  document.querySelectorAll(".box").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  document.getElementById("t-" + b.dataset.t).classList.add("active");
};

calcLoan.onclick = () => {
  const p = parseFloat(lAmt.value), r = parseFloat(lRate.value) / 1200, n = parseInt(lMonths.value, 10);
  if (!p || !n || p <= 0 || n <= 0) return (resLoan.textContent = "Please enter valid loan amount and months.");
  const emi = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const total = emi * n;
  resLoan.innerHTML = `Monthly EMI: <b>${emi.toFixed(2)}</b><br>Total Interest: <b>${(total - p).toFixed(2)}</b><br>Total Payable: <b>${total.toFixed(2)}</b>`;
};

calcHealth.onclick = () => {
  const kg = parseFloat(hKg.value), cm = parseFloat(hCm.value);
  if (!kg || !cm || kg <= 0 || cm <= 0) return (resHealth.textContent = "Please enter valid weight and height.");
  const m = cm / 100;
  const bmi = kg / (m * m);
  const status = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
  const waterLiters = (kg * 0.033).toFixed(1);
  resHealth.innerHTML = `BMI: <b>${bmi.toFixed(1)}</b> (${status})<br>Approx. Daily Water Need: <b>${waterLiters} L</b>`;
};

calcAge.onclick = () => {
  if (!aDob.value) return (resAge.textContent = "Please pick a birth date.");
  const dob = new Date(aDob.value + "T00:00:00"), now = new Date();
  if (dob > now) return (resAge.textContent = "Birth date cannot be in the future.");
  let y = now.getFullYear() - dob.getFullYear();
  let m = now.getMonth() - dob.getMonth();
  let d = now.getDate() - dob.getDate();
  if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  const totalDays = Math.floor((now - dob) / 86400000);
  resAge.innerHTML = `Age: <b>${y} Years, ${m} Months, ${d} Days</b><br>Total Days Lived: <b>${totalDays.toLocaleString()} days</b>`;
};

calcBill.onclick = () => {
  const amt = parseFloat(bAmt.value), disc = parseFloat(bDisc.value) || 0, ppl = parseInt(bPeople.value, 10) || 1;
  if (!amt || amt <= 0) return (resBill.textContent = "Please enter a valid amount.");
  const saved = (amt * disc) / 100;
  const finalAmt = amt - saved;
  resBill.innerHTML = `Discount Saved: <b>${saved.toFixed(2)}</b><br>Final Amount: <b>${finalAmt.toFixed(2)}</b><br>Per Person (${ppl}): <b>${(finalAmt / ppl).toFixed(2)}</b>`;
};