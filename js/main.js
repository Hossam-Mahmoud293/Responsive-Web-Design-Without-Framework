let listItems = document.querySelectorAll(".info-list li");
let contentDivs = document.querySelectorAll(".info-content div");

listItems.forEach(function (item) {
  item.addEventListener("click", function () {
    listItems.forEach(function (li) {
      li.classList.remove("selected");
    });

    item.classList.add("selected");

    contentDivs.forEach(function (div) {
      div.style.display = "none";
    });

    let className = item.getAttribute("data-class");
    let target = document.querySelector("." + className);
    if (target) {
      target.style.display = "block";
    }
  });
});

// Toggel Menu
let toggleBtn = document.querySelector(".toggel-menu");
let tlinks = document.querySelector(".links");

toggleBtn.onclick = function (e) {
  e.stopPropagation();
  this.classList.toggle("menu-active");
  tlinks.classList.toggle("open");
};

document.addEventListener("click", (e) => {
  if (e.target !== toggleBtn && e.target !== tlinks) {
    if (tlinks.classList.contains("open")) {
      toggleBtn.classList.toggle("menu-active");
      tlinks.classList.toggle("open");
    }
  }
});

tlinks.onclick = function (e) {
  e.stopPropagation();
};
