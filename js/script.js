// const wrapper = document.getElementById('marqueeWrapper');
// const track = document.getElementById('marqueeTrack');

// // duplicate content until it fully covers + overflows viewport
// const originalHTML = track.innerHTML;
// while (track.scrollWidth < wrapper.offsetWidth * 2) {
//   track.innerHTML += originalHTML;
// }

// let x = 0;
// const speed = 0.4;

// function animate() {
//   x -= speed;
//   if (Math.abs(x) >= track.scrollWidth / 2) {
//     x = 0;
//   }
//   track.style.transform = `translateX(${x}px)`;
//   requestAnimationFrame(animate);
// }

// animate();



const track = document.getElementById('marqueeTrack');
const content = track.innerHTML;
while (track.scrollWidth < window.innerWidth * 2) { track.innerHTML += content; }
let x = 0; function animate() {
  x -= 0.4;
  if (Math.abs(x) >= track.scrollWidth / 2) x = 0;
  track.style.transform = `translateX(${x}px)`;
  requestAnimationFrame(animate);
} animate(); 