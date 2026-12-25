/* Toggle between showing and hiding the navigation menu links when the user clicks on the hamburger menu / bar icon */
function toggleBurgerMenu() {
  var burgerList = document.getElementById("sitenav-burger-list");
  if (burgerList.classList.contains("active")) {
    burgerList.classList.remove("active");
  } else {
    burgerList.classList.add("active");
  }
}
