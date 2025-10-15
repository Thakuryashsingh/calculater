const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});
 let timeout ;
 let xscale = 1;
 let yscale = 1;
function pointerChapta(){
   
    let xprev = 0;
    let yprev = 0;

    window.addEventListener('mousemove',(dets)=>{

        clearTimeout(timeout);

        xscale = gsap.utils.clamp(.8,1.2,dets.clientX-xprev)
        yscale = gsap.utils.clamp(.8,1.2,dets.clientY-yprev)

        xprev = dets.clientX;
        yprev = dets.clientY;
       
        circlemousefollower(xscale,yscale);

       timeout = setTimeout(()=>{
            document.querySelector("#mincircle").style.transform = `translate(${dets.clientX}px ,${dets.clientY}px) scale(1,1)`;
        },100)
    })
}

function firstPageAnimate(){
    let tl = gsap.timeline();
    tl.from("#nav",{
        y:'-10',
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut
    })
    .to(".boundingelem",{
        y:'0',
        duration: 1.5,
        ease: Expo.easeInOut,
        delay: -1,
        stagger: .2
    })
}
function circlemousefollower() {
    window.addEventListener('mousemove',function(dets){
        document.querySelector("#mincircle").style.transform = `translate(${dets.clientX}px ,${dets.clientY}px) scale(${xscale},${yscale})`;
    })
}
circlemousefollower();
firstPageAnimate();
pointerChapta();


document.querySelectorAll('.ele')
.forEach((ee)=>{

    let rotate = 0;
    let diffRot = 0;
     ee.addEventListener('mouseleave',(dets)=>{
         gsap.to( ee.querySelector('img'),{
             opacity: 0,
             ease: "power3.out", 
             duration: .5
             
    }) ;
    });
    ee.addEventListener('mousemove',(dets)=>{
        let diff = dets.clientY - ee.getBoundingClientRect().top;
        diffRot = dets.clientX - rotate;
        rotate = dets.clientX
         gsap.to( ee.querySelector('img'),{
             display:'flex',
             opacity: 1,
             ease: "power3.out", 
             top:  diff ,
             left: dets.clientX,
             rotate: gsap.utils.clamp(-20,20,diffRot)
    }) ;
    });
    
});

