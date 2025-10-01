function showSidebar() {
  const sidebar = document.querySelector(".sidebar");
  sidebar.style.display = "flex";
}
function hideSidebar() {
  const sidebar = document.querySelector(".sidebar");
  sidebar.style.display="none"
}

window.onload = () => {
  // Start H1 typing after 1 minute
  setTimeout(() => {
    const h1 = document.querySelector(".far-weyn");
    h1.style.animationPlayState = "running";

    // When H1 finishes (4s later), start P typing
    setTimeout(() => {
      const p = document.querySelector(".type-effect");
      p.style.animationPlayState = "running";
    }, 4000); // matches H1 animation time
  }, 60000); // 60,000ms = 1 minute
};
const homeLink = document.getElementById("home-link");
const blogLink = document.getElementById("blog-link");

const homeSection = document.getElementById("home-section");
const blogSection = document.getElementById("blog-section");

// Show home
homeLink.addEventListener("click", (e) => {
  e.preventDefault();
  homeSection.style.display = "block";
  blogSection.style.display = "none";
});

// Show blog posts
blogLink.addEventListener("click", (e) => {
  e.preventDefault();
  homeSection.style.display = "none";
  blogSection.style.display = "block";
});

// Simple form submit feedback
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent default submit
  alert("Thank you for contacting me! I will get back to you soon.");
  form.reset();
});
