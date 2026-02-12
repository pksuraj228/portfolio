// Typing Effect
const text = ["Full Stack Developer", "MERN Stack Developer", "Frontend developer", "Backend developer"];
let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function type() {
  currentText = text[i];
  document.querySelector(".typing").textContent =
    currentText.substring(0, j);

  if (!isDeleting && j < currentText.length) {
    j++;
    setTimeout(type, 100);
  } else if (isDeleting && j > 0) {
    j--;
    setTimeout(type, 50);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) i = (i + 1) % text.length;
    setTimeout(type, 800);
  }
}

type();


// Skill + Reveal Animation
window.addEventListener("scroll", () => {

  document.querySelectorAll(".progress-bar").forEach(bar => {
    if (bar.getBoundingClientRect().top < window.innerHeight - 100) {
      bar.style.width = bar.getAttribute("data-width");
    }
  });

  document.querySelectorAll(".reveal").forEach(sec => {
    if (sec.getBoundingClientRect().top < window.innerHeight - 100) {
      sec.classList.add("active");
    }
  });

});


// Particles Background
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    size: { value: 3 },
    color: { value: "#00f7ff" },
    line_linked: { enable: true, color: "#00f7ff" },
    move: { speed: 2 }
  }
});

(function(){
  emailjs.init("YOUR_PUBLIC_KEY");
})();

document.getElementById("contact-form")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
      .then(function() {
        alert("Message Sent Successfully!");
      }, function(error) {
        alert("Failed to send message.");
      });
});

