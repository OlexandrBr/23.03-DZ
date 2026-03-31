const items = document.querySelectorAll("li");

for (let i = 0; i < items.length; i++) {
  items[i].addEventListener("click", function (e) {

    const child = this.querySelector("ul");

    if (child) {
      if (child.style.display === "none") {
        child.style.display = "block";
      } else {
        child.style.display = "none";
      }
    }

    e.stopPropagation(); //підказав ШІ
  });
}