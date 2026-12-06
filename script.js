let inp = document.getElementById("inp");
let items = document.querySelectorAll(".items");
let btn = document.querySelectorAll(".category-btn");

inp.addEventListener("keyup", filterProduct);

btn.forEach((data) => {
  data.addEventListener("click", (e) => {
    let value = e.currentTarget.dataset.category;

    btn.forEach((button) => {
      button.classList.remove("active");
    });

    e.currentTarget.classList.add("active");

    items.forEach((data) => {
      let value2 = data.getAttribute("data-category");

      if (value == value2 || value == "all") {
        data.style.display = "block";
      } else {
        data.style.display = "none";
      }
    });
  });
});

function filterProduct() {
  let ans = inp.value.toLowerCase();

  items.forEach((card) => {
    let title = card.querySelector("h2").textContent.toLowerCase();
    let category = card.getAttribute("data-category");

    if (title.includes(ans) || category.includes(ans)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
