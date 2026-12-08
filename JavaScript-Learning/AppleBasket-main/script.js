// Select elements
const basket1El = document.querySelector(".basket-1");
const basket2El = document.querySelector(".basket-2");

const rightArrow = document.querySelector(".right-arrow");
const leftArrow = document.querySelector(".left-arrow");

// Convert text to number helper
function getCount(element) {
  return Number(element.textContent);
}

// Right arrow: Basket 1 → Basket 2
rightArrow.addEventListener("click", () => {
  let basket1Count = getCount(basket1El);
  let basket2Count = getCount(basket2El);

  if (basket1Count > 0) {
    basket1El.textContent = basket1Count - 1;
    basket2El.textContent = basket2Count + 1;
  }
});

// Left arrow: Basket 2 → Basket 1
leftArrow.addEventListener("click", () => {
  let basket1Count = getCount(basket1El);
  let basket2Count = getCount(basket2El);

  if (basket2Count > 0) {
    basket2El.textContent = basket2Count - 1;
    basket1El.textContent = basket1Count + 1;
  }
});
