 

let url = "https://catfact.ninja/fact";

let btn = document.querySelector("button");
btn.addEventListener("click",async () => {
let fact = await getFact();
let p = document.querySelector("#result");
p.innerText = fact;  

});

async function getFact(){
  try{
    let res = await axios.get(url);
    return res.data.fact ;
  }catch(err){
  return "No fact found";
  };
};


 