//  map 
const map = new Map()
map.set('IN','India')
map.set('USA','United States of America')
map.set('FR',"France")

// console.log(map);


for (const [key,value] of map) {
    // console.log(key,':-',value);
};




const coding = ['js','ruby','java','php','python','c','c++']

coding.forEach(function(val){ 
    // console.log(val);

})




coding.forEach((key) => {
//    console.log(key)
})



function printMe(item) {
console.log(item)

}

// coding.forEach(printMe);



const myCoading = [
    {
        languageName:"javascript",
        languagefileName:"js"
    
    },
    {
        languageName:"java ",
        languagefileName:"java"
    
    },
    {
        languageName:"python",
        languagefileName:"py"
    
    },
]
myCoading.forEach((item)=>{
    console.log(item.languageName);
    
})

