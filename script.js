
// Music menu
const musicLink = document.getElementById("music-link");
const musicLinks = document.getElementById("music-links");

if (musicLink && musicLinks) {
  musicLink.addEventListener("click", function (event) {
    event.preventDefault();

    musicLink.hidden = true;
    musicLinks.hidden = false;

    musicLink.setAttribute("aria-expanded", "true");
  });
}

// Tickets available at door

const doorLink = document.getElementById("door-link");

if (doorLink) {
  doorLink.addEventListener("click", function (event) {
    event.preventDefault();

    this.outerHTML = `<span class="door-message">tickets available at door</span>`;
  });
}