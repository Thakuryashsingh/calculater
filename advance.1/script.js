const promiseOne = new Promise(function(resolve,reject){
    setTimeout(()=>{
        resolve({
            userName : "yash singh" , email : "yashsingh@123.com"
        });
    },1000);
});

promiseOne.then(function (parent) {
    console.log(parent);
    
});

const promiseTwo = new Promise(function(resolve,reject){
    setTimeout(() => {
        let error = false;
        if(!error){
            resolve({
                userName:"Thakur",passward:"1234"
            })
        }else{
            reject("ERROR : Something went wrong")
        }
        
    },1000)
})


promiseTwo.then((user) => {
    console.log(user);
    return user.userName
})
.then((userName) => {
    console.log(userName);
    
})
.catch((error) => {
    console.log(error);
    
})

const promiseThree = new Promise(function(resolve,reject){
    setTimeout(() => {
        let error = true;
        if(!error){
            resolve({
                userName:"javaScript",passward:"1234"
            })
        }else{
            reject("ERROR : JS went wrong")
        }
        
    },1000)
})

async function consumePromiseThree() {
    try{
        const response = await promiseThree;
        console.log(response);
        
    }catch(error){
        console.log(error);
        
    }
}

consumePromiseThree()




 async function getAllUser(){
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json();
        console.log(data);
                
    }catch(error){
        console.log(error,"error");
        
    }
}

getAllUser()