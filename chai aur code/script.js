// const parent = document.querySelector(".parent");
// console.log(parent);
// console.log(parent.children);
// console.log(parent.children[1].innerHTML);
//  for (let  i = 0;  i < parent.children.length;  i++) {
//     console.log(parent.children[i].innerHTML);
    
//  }

// parent.children[2].style.color = "orange"
// parent.children[3].style.backgroundColor = "red"
// console.log(parent.firstElementChild);
// console.log(parent.lastElementChild);


// const day = document.querySelector('.day');

// console.log(day);
// console.log(day.parentElement);
// console.log(day.nextElementSibling);
// console.log(parent.childNodes);


// const div = document.createElement('div');
// console.log(div);
// div.className = 'main';
// div.id = 'first';
// div.style.backgroundColor = 'orange';
// div.setAttribute("title","generate");
// const addText = document.createTextNode("chai aur code");
// div.appendChild(addText);
// document.body.appendChild(div);



// IT TRAVERSE THE WHOLE TREE(NOT OPTIMIZED CODE)


function addLanguage(langName){
   const li =  document.createElement('li');
   li.innerText = `${langName}`;
   document.querySelector('ul').
   appendChild(li)

}

// addLanguage("java");


// OR

//OPTIMIZED CODE


function addLanguage(langName){
    const li = document.createElement('li');
    const addText = document.createTextNode(langName);
    li.appendChild(addText);
    const ul = document.querySelector(".language");
    ul.appendChild(li);
}
addLanguage('golang');
addLanguage('python')
addLanguage('css')

// EDIT

const secondLang = document.querySelector('li:nth-child(2)');
const newli = document.createElement('li');
newli.textContent = "Mojo";
secondLang.replaceWith(newli);

// EDIT

const firstLang = document.querySelector('li:first-child');
firstLang.outerHTML = '<li>TypeScript<li>'



