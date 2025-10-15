

// Filter method ;

const books =[
    {title : 'Book One', gener:'fiction',publish:1981,
        edition:2004},
    {title : 'Book Two', gener:'Non-fiction',publish:1992,
        edition:2008},
    {title : 'Book Three', gener:'History',publish:1999,
        edition:2007},
    {title : 'Book Four', gener:'Non-fiction',publish:1989,
        edition:2010},
    {title : 'Book Five', gener:'Science',publish:2009,
        edition:2014},
    {title : 'Book Six', gener:'fiction',publish:1987,
        edition:2010},
    {title : 'Book Seven', gener:'History',publish:1986,
        edition:1996},
    {title : 'Book Eight', gener:'Science',publish:2011,
        edition:2016},
    {title : 'Book Nine', gener:'Non-fiction',publish:1981,
        edition:1989},    
];

const userBooks = books.filter((bk)=>{
    return bk.publish >=1991 && bk.gener === 'Non-fiction'
});

// console.log(userBooks);



// Map Function

const  myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


const newNums = myNumbers.map( (num) => num * 15).map((num)=> num+1).filter((num)=> num%2 == 0)
console.log(newNums);