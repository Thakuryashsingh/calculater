let count = 0 ;
let sec = 10 ;
let progress = document.querySelector(".fill");
let num = document.querySelector(".num");
let percent = document.querySelector(".percent");
let Downloded = document.querySelector(".big-number");

let pro =setInterval(function() {
  if(count <= 99){
    count ++ ;
    progress.style.width = `${count}%;`
    num.textContent = `${count}%`;
    percent.textContent = `${count}%`;
   }else{
     Downloded.textContent = "Downloded";
    clearInterval(pro);
   }

},(sec * 1000) / 100);
