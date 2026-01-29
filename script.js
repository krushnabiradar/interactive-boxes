const options = document.querySelectorAll(".option");
const totalPriceEl = document.getElementById("total-price");

function updateTotal(option) {
  const price = option.dataset.price;
  totalPriceEl.textContent = price;
}

options.forEach((option) => {
  option.addEventListener("click", () => {
    options.forEach((item) => {
      item.classList.remove("active");
      item.querySelector("input").checked = false;
    });

    option.classList.add("active");
    option.querySelector("input").checked = true;

    updateTotal(option);
  });
});

// Ensure correct total on page load
const activeOption = document.querySelector(".option.active");
if (activeOption) {
  updateTotal(activeOption);
}
