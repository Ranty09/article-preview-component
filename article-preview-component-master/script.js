

const shareBtn = document.querySelector(".share-box");
const socialShareBtn = document.querySelector(".social-share-box");
const socialsBox = document.querySelector(".socials-box");


function toggleSocials (){
  socialsBox.classList.toggle("opened");
}

shareBtn.addEventListener("click", toggleSocials);

socialShareBtn.addEventListener("click", toggleSocials);



