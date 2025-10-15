 let passward = document.querySelector("#password");
 let email = document.querySelector("#email"); 
 let form = document.querySelector("form");

 form.addEventListener("submit",function  (dets) {
    dets.preventDefault();
    
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
    let isvalid = true ;
    
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

    let emailans = emailRegex.test(email.value);
    let passwordans = passwordRegex.test(passward.value);
     
    if(!emailans){
        document.querySelector("#emailError").textContent = "Email is incorrect";
        isvalid = false
    }
    if(!passwordans){
        document.querySelector("#passwordError").textContent = "Passward is incorrect";
        isvalid = false
    }
    if(isvalid){
        document.querySelector("#message").textContent = "Everything is correct"
    }
 }); 