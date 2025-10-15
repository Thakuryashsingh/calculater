const users = [
  {
    name: "amish rathore",
    pic: "https://images.unsplash.com/photo-1760159201329-521cd85a5bf9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    bio: "silent chaos in a loud world 🌌 | not for everyone 🚫"
  },
  {
    name: "riya sharma",
    pic: "https://images.unsplash.com/photo-1742201906101-428bb48b9866?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=765",
    bio: "smiles hide more than words can say 😊 | imperfectly perfect 🌻"
  },
  {
    name: "arjun mehta",
    pic: "https://media.istockphoto.com/id/2196236205/photo/young-businesswoman-working-on-laptop-during-a-meeting-in-a-modern-office.jpg?s=2048x2048&w=is&k=20&c=ebHhZfM7wahB1qBYdsfyMfxJkwE4udl9bSFtCMPfLHg=",
    bio: "coding my way through life 💻 | caffeine & logic ☕"
  },
  {
    name: "priya verma",
    pic: "https://plus.unsplash.com/premium_photo-1760124267696-0fc8c30565ab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074",
    bio: "sunshine mixed with a little hurricane ☀️🌪️ | unapologetically me 💋"
  },
  {
    name: "rohan patel",
    pic: "https://images.unsplash.com/photo-1760083139794-3d6d69faabe1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1172",
    bio: "lost in pixels & playlists 🎧🖼️ | minimal vibes only ✨"
  },
  {
    name: "isha singh",
    pic: "https://images.unsplash.com/photo-1760028344790-e975ec0f1025?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=685",
    bio: "quiet minds have the loudest thoughts 🤫 | art in motion 🎨"
  },
  {
    name: "kartik solaki",
    pic: "https://plus.unsplash.com/premium_photo-1717269891351-2ef84c3131d2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1157",
    bio: "chaotic good energy ⚡ | never not creating 🚀"
  }
];

function showUser(arr){
    arr.forEach( (user)=> {
        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = user.pic;
        img.classList.add("bg-imgj");

        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage =  `url(${user.pic})`;
        blurredLayer.classList.add("blurred-layer");

        const content = document.createElement("div");
        content.classList.add("content");

        const heading = document.createElement("div");
        heading.textContent = user.name;

        const para = document.createElement("div");
        para.textContent = user.bio;

        content.appendChild(heading);
        content.appendChild(para)

        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);

        document.querySelector(".cards").appendChild(card);

    });
}

showUser(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input",function(){
  let newUser = users.filter(function (user) {
    return user.name.startsWith(inp.value)
   });
 
  document.querySelector(".cards").innerHTML = "";
  showUser(newUser);
});