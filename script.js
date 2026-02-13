// Cache for loaded pages
const pageCache = {};

// Slideshow variables
let currentSlideIndex = 0;
const wallpapers = [
  "assets/wallpaper.jpg",
  "assets/wallpaper2.jpg",
  "assets/wallpaper3.jpg",
  "assets/wallpaper4.jpg",
];

// Slideshow functions
function changeSlide(n) {
  currentSlideIndex += n;
  if (currentSlideIndex >= wallpapers.length) {
    currentSlideIndex = 0;
  } else if (currentSlideIndex < 0) {
    currentSlideIndex = wallpapers.length - 1;
  }
  updateSlide();
}

function currentSlide(n) {
  currentSlideIndex = n;
  updateSlide();
}

function updateSlide() {
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) {
    heroBg.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${wallpapers[currentSlideIndex]}')`;
  }

  // Update dot indicators
  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot, index) => {
    if (index === currentSlideIndex) {
      dot.style.opacity = "1";
      dot.style.background = "rgba(255, 255, 255, 1)";
    } else {
      dot.style.opacity = "0.4";
      dot.style.background = "rgba(255, 255, 255, 0.4)";
    }
  });
}

// Navigation functionality
async function showPage(pageName) {
  // Handle home page
  if (pageName === "home") {
    document.getElementById("pages-container").innerHTML = "";
    document.getElementById("home").classList.add("active");
    updateNavLinks("home");
    window.scrollTo(0, 0);
    return;
  }

  // Hide home page and clear active
  document.getElementById("home").classList.remove("active");

  // Load page from file (cache busting with timestamp for live reload)
  try {
    const response = await fetch(`${pageName}.html?t=${Date.now()}`);
    if (!response.ok) throw new Error(`Failed to load ${pageName}.html`);
    pageCache[pageName] = await response.text();
  } catch (error) {
    console.error(`Error loading page: ${error.message}`);
    document.getElementById("pages-container").innerHTML =
      "<p>Error loading page.</p>";
    return;
  }

  // Inject the page content and show it
  document.getElementById("pages-container").innerHTML = pageCache[pageName];

  // Add active class to the loaded section
  const section = document.getElementById(pageName);
  if (section) {
    section.classList.add("active");
  }

  // Update nav links
  updateNavLinks(pageName);

  // Close mobile menu
  document.getElementById("navLinks").classList.remove("active");

  // Scroll to top
  window.scrollTo(0, 0);
}

// Update active nav link
function updateNavLinks(pageName) {
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.classList.remove("active");
    const linkText = link.textContent.toLowerCase();
    if (pageName === "home" && linkText === "home") {
      link.classList.add("active");
    } else if (pageName !== "home" && linkText === pageName) {
      link.classList.add("active");
    }
  });
}

// Mobile menu toggle
function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
}

// Category toggle
function toggleCategory(header) {
  const content = header.nextElementSibling;
  const icon = header.querySelector(".toggle-icon");

  content.classList.toggle("collapsed");
  icon.textContent = content.classList.contains("collapsed") ? "▶" : "▼";
}

// Form submission
function handleSubmit(event) {
  event.preventDefault();
  alert("Thank you for your message! We will get back to you soon.");
  event.target.reset();
}

// Reservation submission
function handleReservation(event) {
  event.preventDefault();
  const name = document.getElementById("res-name").value;
  const date = document.getElementById("res-date").value;
  const time = document.getElementById("res-time").value;
  alert(
    `Thank you, ${name}! Your reservation for ${date} at ${time} has been received. We will confirm shortly.`,
  );
  event.target.reset();
}

// Close mobile menu when clicking outside
document.addEventListener("click", function (event) {
  const nav = document.querySelector("nav");
  const navLinks = document.getElementById("navLinks");
  const menuToggle = document.querySelector(".menu-toggle");

  if (!nav.contains(event.target) && navLinks.classList.contains("active")) {
    navLinks.classList.remove("active");
  }
});

// Auto-advance slideshow every 6 seconds
setInterval(() => {
  const home = document.getElementById("home");
  if (home && home.classList.contains("active")) {
    changeSlide(1);
  }
}, 6000);
