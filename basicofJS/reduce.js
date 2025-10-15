const myNums = [1,2,3,4,5,6,7,8,9,10]

const myTotal = myNums.reduce((acc,currval) => {
    console.log(`acc -: ${acc} and currval -: ${currval}`);
    
    return acc + currval
},0)

// console.log(myTotal);


const shoppingCart = [
    {
        itemName: 'c course',
        price:1999
    },
    {
        itemName: 'js course',
        price:2999
    },
    {
        itemName: 'java course',
        price:3999
    },
    {
        itemName: 'py course',
        price:4999
    }
]




