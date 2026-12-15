const track = document.querySelector("#projectTrack");

const amountToScroll = () => Math.min(track.clientWidth * 0.78, 390);

document.querySelector("#next").addEventListener("click", () => {
  track.scrollBy({
    left: amountToScroll(),
    behavior: "smooth"
  });
});

document.querySelector("#previous").addEventListener("click", () => {
  track.scrollBy({
    left: -amountToScroll(),
    behavior: "smooth"
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();