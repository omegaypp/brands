const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});


var side = document.querySelector("#lefti")
var imgTag = document.querySelector("#main-img");
var extract = document.querySelectorAll("#lefti h1");
var descEl = document.querySelector('#tab-desc');

extract.forEach(function(e) {
  e.addEventListener("click", function() {
     extract.forEach(el => {
         el.style.padding = "0 2vw";
        el.style.color = "gray";
        el.classList.remove('active');
     });
     e.style.color = "#EFEAE3"; 
    e.style.padding = "0 0";
    e.classList.add('active');
    var img = e.getAttribute("data-image");
    imgTag.src = img; // update <img>
    if (descEl) {
      var text = e.getAttribute('data-desc') || '';
      if (text) descEl.textContent = text;
    }
  });
});

// initialize description on load based on active tab
if (descEl) {
  var active = document.querySelector('#lefti h1.active');
  if (active) {
    var text = active.getAttribute('data-desc') || '';
    if (text) descEl.textContent = text;
  }
}

function page4Animation(){
var elemC = document.querySelector("#elem-container")
var fixed = document.querySelector('#fixed-image')
elemC.addEventListener("mouseenter",function(){
    fixed.style.display = 'block'
})
elemC.addEventListener("mouseleave",function(){
    fixed.style.display = 'none'
})

var elems = document.querySelectorAll(".elem")
elems.forEach(function(e){
e.addEventListener("mouseenter",function(){
    var image = e.getAttribute("data-name")
    fixed.style.backgroundImage = `url(${image})`
})
})
}
   function swiperAnimation(){
 var swiper = new Swiper(".mySwiper", {
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 100,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
   } 
swiperAnimation()  
page4Animation()
function menuAnimation(){
  var menu = document.querySelector("nav h3")
var full= document.querySelector("#full-scr")
var navimg = document.querySelector("nav img")
var flag  = 0;
menu.addEventListener("click",function(){
    if(flag==0){
 full.style.top = 0;
 navimg.style.opacity = 0;
 flag = 1;
    }
    else{
         full.style.top = "-100%";
 navimg.style.opacity = 1;
 flag = 0;
    }

})
}
menuAnimation()


var loader = document.querySelector("#loader")
setTimeout(function(){
  loader.style.top = "-100%"
},4000)