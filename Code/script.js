 let btn = document.querySelector("button");
 let ul = document.querySelector("ul");
 let inp = document.querySelector("input");
 btn.addEventListener("click",function(){
    let item = document.createElement("li");
     item.innerText = inp.value;


    let dblbtn = document.createElement("button");
    dblbtn.innerText = "delete"
    dblbtn.classList.add("delete");
    item.appendChild(dblbtn);
    

    ul.appendChild (item);
    console.log(inp.value);
    inp.value = "";
 });

   ul.addEventListener("click",function(event){
         event.target.nodeName 
         let listItem = event.target.parentElement;
         listItem.remove();
         console.log("deleated");
     
     
   });