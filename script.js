// THIS WAS THE REFERENCE 
// function recursiveAnimateTitle(string) {
//   let firstLetter = string[0];
//   let title = document.querySelector('title');
//   title.innerHTML += firstLetter;
//   if (string.length > 1) {
//     setTimeout(function() {
//       recursiveAnimateTitle(string.substring(1));
//     }, 100);
//   }
// }

// function animateTitle(string) {
//   document.querySelector('title').innerHTML = "";
//   recursiveAnimateTitle(string);
// }

// animateTitle('Pornraksa');

// THIS ANIMATION WAS MADE WITH COPILOT

// function recursiveAnimateTitle(string, original) {
//   if (string.length > 0) {
//     document.title += string[0];
//     setTimeout(function() {
//       recursiveAnimateTitle(string.substring(1), original);
//     }, 100);
//   } else {
//     // Restart the animation after a short pause
//     setTimeout(function() {
//       document.title = "";
//       recursiveAnimateTitle(original, original);
//     }, 500);
//   }
// }

// function animateTitle(string) {
//   document.title = "";
//   recursiveAnimateTitle(string, string);
// }

// animateTitle('Pornraksa Suksawaeng');


// MY NAVIGATION MENU 
const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('#.nav-links');

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
}