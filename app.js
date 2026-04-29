function checkFuel() {
  let fuel = document.getElementById("fuelInput").value.toLowerCase();
  let result = document.getElementById("result");

if (fuel < 0.25) {
    result.innerHTML = "⛔ Please refill the fuel!";
    result.style.color = "red";
  } 
  else {
    result.innerHTML = "✅ Fuel level is okay!";
    result.style.color = "green";
  }
}