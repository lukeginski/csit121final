const navlinks = document.querySelectorAll("nav a");

let currentLocation = location.href;

let navLinkLen = navlinks.length;

for(let i=0; i<navLinkLen; i++){
  if(navlinks[i].href === currentLocation){
    navlinks[i].classList.add("active");
  } else {
    navlinks[i].classList.remove("active");
  }
}