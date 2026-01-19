function toggle() {
  const nav = document.getElementById("nav");
  nav.style.display = nav.style.display === "none" ? "block" : "none";
}

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((nav) => {
        nav.classList.remove("active");
        document
          .querySelector(`header nav a[href*=` + id + `]`)
          .classList.add("active");
      });
    }
  });
};
