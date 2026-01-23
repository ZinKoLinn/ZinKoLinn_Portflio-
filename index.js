function toggle() {
  const nav = document.getElementById("nav");
  nav.style.display = nav.style.display === "none" ? "block" : "none";
}

function getNavLinkFromSection(section) {
  return document.querySelector(`header nav a[href="#${section.id}"]`);
}

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((nav) => {
          nav.classList.remove("active");
        });
        const activeNav = getNavLinkFromSection(entry.target);
        activeNav.classList.add("active");
      }
    });
  },
  {
    threshold: 0.4,
  },
);

sections.forEach((section) => {
  observer.observe(section);
});
