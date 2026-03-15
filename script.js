// ================= HERO ROTATING TEXT =================
const roles = [
  "Power BI Developer",
  "Analyzing data for meaningful insights",
  "Data Science Enthusiast",
  "Data Analyst",
  "Transforming data into business insights"
];
let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  const displayText = document.getElementById("changing-text");
  if (!displayText) return;

  if (!isDeleting && charIndex < roles[index].length) {
    currentText += roles[index].charAt(charIndex);
    charIndex++;
  } else if (isDeleting && charIndex > 0) {
    currentText = currentText.slice(0, -1);
    charIndex--;
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      index = (index + 1) % roles.length;
    }
  }

  displayText.textContent = currentText;
  setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();

// ================= MOBILE MENU =================
function openmenu() {
  document.getElementById("sidemenu").classList.add("open");
}

function closemenu() {
  document.getElementById("sidemenu").classList.remove("open");
}

// Close menu if user clicks outside of it
document.addEventListener("click", function (e) {
  const menu = document.getElementById("sidemenu");
  const menuIcon = document.querySelector(".menu-icon");
  if (
    menu &&
    menu.classList.contains("open") &&
    !menu.contains(e.target) &&
    e.target !== menuIcon
  ) {
    menu.classList.remove("open");
  }
});

// ================= CONTACT FORM ALERT =================
const form = document.getElementById('contact-form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("✅ Message sent successfully!");
            form.reset();
        } else {
            alert("❌ Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});