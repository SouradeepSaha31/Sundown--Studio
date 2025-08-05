function fixedimganimation(){
  var elemC = document.querySelector("#elem-container")
  var fixed = document.querySelector("#fixed-image")
  elemC.addEventListener("mouseenter",function(){
    fixed.style.display = "block"
  })
  elemC.addEventListener("mouseleave",function(){
    fixed.style.display = "none"
  })
  
  
  var elems = document.querySelectorAll(".elem")
  elems.forEach(function(e){
    e.addEventListener("mouseenter", function(){
    var image = e.getAttribute("data-image")
    fixed.style.backgroundImage = `url(${image})`
  })
  })
}
fixedimganimation()





function hero4animation(){
  
var design = document.querySelector("#de")
var product = document.querySelector("#pro")
var execution = document.querySelector("#ex")
var img1 = document.querySelector("#img1")
var img2 = document.querySelector("#img2")
var img3 = document.querySelector("#img3")
var text1 = document.querySelector("#deh2")
var text2 = document.querySelector("#proh2")
var text3 = document.querySelector("#exh2")
var line2 = document.querySelector("#line2")

design.addEventListener("click", function(){
  design.style.color = "#fff"
  product.style.color = "#4f4a45"
  execution.style.color = "#4f4a45"
  line2.style.top = "5px"
  line2.style.transition = "all ease 0.2s"
  text1.style.opacity  = 1
  text2.style.opacity  = 0
  text3.style.opacity  = 0
  img1.style.opacity = 1
  img2.style.opacity = 0
  img3.style.opacity = 0
  text1.style.transition = "all ease 0.2s"
  text1.style.transitionDelay = "0.2s"
  text2.style.transition = "all ease 0.2s"
  text3.style.transition = "all ease 0.2s"
  img1.style.transition = "all ease 0.2s"
  img1.style.transitionDelay = "0.2s"
  img2.style.transition = "all ease 0.2s"
  img3.style.transition = "all ease 0.2s"

})
product.addEventListener("click", function(){
  design.style.color = "#4f4a45"
  product.style.color = "#fff"
  execution.style.color = "#4f4a45"
  line2.style.top = "71px"
  line2.style.transition = "all ease 0.2s"
  text1.style.opacity  = 0
  text2.style.opacity  = 1
  text3.style.opacity  = 0
  img1.style.opacity = 0
  img2.style.opacity = 1
  img3.style.opacity = 0
  text1.style.transition = "all ease 0.2s"
  text2.style.transition = "all ease 0.2s"
  text2.style.transitionDelay = "0.2s"
  text3.style.transition = "all ease 0.2s"
  img1.style.transition = "all ease 0.2s"
  img2.style.transition = "all ease 0.2s"
  img2.style.transitionDelay = "0.2s"
  img3.style.transition = "all ease 0.2s"
})
execution.addEventListener("click", function(){
  design.style.color = "#4f4a45"
  product.style.color = "#4f4a45"
  execution.style.color = "#fff"
  line2.style.top = "140px"
  line2.style.transition = "all ease 0.2s"
  text1.style.opacity  = 0
  text2.style.opacity  = 0
  text3.style.opacity  = 1
  img1.style.opacity = 0
  img2.style.opacity = 0
  img3.style.opacity = 1
  text1.style.transition = "all ease 0.2s"
  text2.style.transition = "all ease 0.2s"
  text3.style.transition = "all ease 0.2s"
  text3.style.transitionDelay = "0.2s"
  img1.style.transition = "all ease 0.2s"
  img2.style.transition = "all ease 0.2s"
  img3.style.transition = "all ease 0.2s"
  img3.style.transitionDelay = "0.2s"
})

}
hero4animation()

function swiper(){
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
}
swiper()

function loader(){
  var tl = gsap.timeline()

tl.to("#h1-1",{
  display:"block",
  delay:0.5,
  duration:0.25
})
tl.to("#h1-1",{
  display:"none",
  duration:0.25
})
tl.to("#h1-2",{
  display:"block",
  duration:0.25
})
tl.to("#h1-2",{
  display:"none",
  duration:0.25
})
tl.to("#h1-3",{
  display:"block",
  duration:0.25
})
tl.to("#h1-3",{
  display:"none",
  duration:0.25
})

var loader = document.querySelector("#loader")

setTimeout(function(){
  loader.style.top = "-100%"
},2000)
}
loader()


function handleResize2() {
  const windowWidth2 = window.innerWidth;

  // Example: Change background color based on window width
  if (windowWidth2 < 600) {
    function optionanimation(){
    }
    optionanimation()
    
  } 
  else {
    function optionanimation(){
      gsap.from("#elem1",{
        y:100,
        opacity:0,
        duration:1,
        // delay:5,
        scrollTrigger:{
          trigger:"#elem1",
          scroller:"body",
          // markers:true,
          start:"-50% 90%",
          end:"-50% 90%",
          scrub:2
        }
      })
      gsap.from("#elem2",{
        y:100,
        opacity:0,
        duration:1,
        // delay:5,
        scrollTrigger:{
          trigger:"#elem2",
          scroller:"body",
          // markers:true,
          start:"-50% 90%",
          end:"-50% 90%",
          scrub:2
        }
      })
      gsap.from("#elem3",{
        y:100,
        opacity:0,
        duration:1,
        // delay:5,
        scrollTrigger:{
          trigger:"#elem3",
          scroller:"body",
          // markers:true,
          start:"-50% 90%",
          end:"-50% 90%",
          scrub:2
        }
      })
      gsap.from("#elem4",{
        y:100,
        opacity:0,
        duration:1,
        // delay:5,
        scrollTrigger:{
          trigger:"#elem4",
          scroller:"body",
          // markers:true,
          start:"-50% 90%",
          end:"-50% 90%",
          scrub:2
        }
      })
      gsap.from("#elem5",{
        y:100,
        opacity:0,
        duration:1,
        // delay:5,
        scrollTrigger:{
          trigger:"#elem5",
          scroller:"body",
          // markers:true,
          start:"-50% 90%",
          end:"-50% 90%",
          scrub:2
        }
      })
      gsap.from("#elem6",{
        y:100,
        opacity:0,
        duration:1,
        // delay:5,
        scrollTrigger:{
          trigger:"#elem6",
          scroller:"body",
          // markers:true,
          start:"-50% 90%",
          end:"-50% 90%",
          scrub:2
        }
      })
      gsap.from("#elem7",{
        y:100,
        opacity:0,
        duration:1,
        // delay:5,
        scrollTrigger:{
          trigger:"#elem7",
          scroller:"body",
          // markers:true,
          start:"-50% 90%",
          end:"-50% 90%",
          scrub:2
        }
      })
    }
    optionanimation()
  }
}
// Initial setup
handleResize2();
// Add event listener for window resize
window.addEventListener('resize', handleResize);



function optionanimation(){
  gsap.from("#elem1",{
    y:100,
    opacity:0,
    duration:1,
    // delay:5,
    scrollTrigger:{
      trigger:"#elem1",
      scroller:"body",
      // markers:true,
      start:"-50% 90%",
      end:"-50% 90%",
      scrub:2
    }
  })
  gsap.from("#elem2",{
    y:100,
    opacity:0,
    duration:1,
    // delay:5,
    scrollTrigger:{
      trigger:"#elem2",
      scroller:"body",
      // markers:true,
      start:"-50% 90%",
      end:"-50% 90%",
      scrub:2
    }
  })
  gsap.from("#elem3",{
    y:100,
    opacity:0,
    duration:1,
    // delay:5,
    scrollTrigger:{
      trigger:"#elem3",
      scroller:"body",
      // markers:true,
      start:"-50% 90%",
      end:"-50% 90%",
      scrub:2
    }
  })
  gsap.from("#elem4",{
    y:100,
    opacity:0,
    duration:1,
    // delay:5,
    scrollTrigger:{
      trigger:"#elem4",
      scroller:"body",
      // markers:true,
      start:"-50% 90%",
      end:"-50% 90%",
      scrub:2
    }
  })
  gsap.from("#elem5",{
    y:100,
    opacity:0,
    duration:1,
    // delay:5,
    scrollTrigger:{
      trigger:"#elem5",
      scroller:"body",
      // markers:true,
      start:"-50% 90%",
      end:"-50% 90%",
      scrub:2
    }
  })
  gsap.from("#elem6",{
    y:100,
    opacity:0,
    duration:1,
    // delay:5,
    scrollTrigger:{
      trigger:"#elem6",
      scroller:"body",
      // markers:true,
      start:"-50% 90%",
      end:"-50% 90%",
      scrub:2
    }
  })
  gsap.from("#elem7",{
    y:100,
    opacity:0,
    duration:1,
    // delay:5,
    scrollTrigger:{
      trigger:"#elem7",
      scroller:"body",
      // markers:true,
      start:"-50% 90%",
      end:"-50% 90%",
      scrub:2
    }
  })
}
optionanimation()

gsap.from("#innerhero-4",{
  y:200,
  opacity:0,
  duration:0.8,
  scrollTrigger:{
    trigger:"#innerhero-4",
    scroller:"body",
    // markers:true,
    start:"-20% 90%",
    end:"-20% 90%",
    scrub:2
  }
})

gsap.from(".swiper-slide",{
  y:200,
  opacity:0,
  duration:0.8,
  scrollTrigger:{
    trigger:".swiper-slide",
    scroller:"body",
    // markers:true,
    start:"-20% 90%",
    end:"-20% 90%",
    scrub:2
  }
})


// Responsive ----------------------------------------------------------------------------

var menu = document.querySelector("#menu")
var hr1 = document.querySelector("#hr1")
var hr2 = document.querySelector("#hr2")
var slide = document.querySelector("#hidden-nav")
var shadow = document.querySelector("#shadow")
var logo = document.querySelector("nav img")
var flag = 0

menu.addEventListener("click",function(){
  if(flag == 0){
   logo.style.opacity = 0
    slide.style.transform = "translateY(0%)"
    shadow.style.transform = "translateY(0%)"
    slide.style.transition = "all ease 0.5s"
    shadow.style.transition = "all ease 0.3s"

    hr1.style.transition = "all ease 0.1s"
    hr2.style.transition = "all ease 0.1s"
    hr1.style.top = "8px"
    hr2.style.top = "8px"
    setTimeout(function(){
      hr1.style.transition = "all ease 0.4s"
      hr2.style.transition = "all ease 0.4s"
      hr1.style.transform = "rotate(-45deg)"
      hr2.style.transform = "rotate(45deg)"
    },100)
    flag = 1
  }
  else{
    logo.style.opacity = 1
      slide.style.transform = "translateY(-100%)"
      shadow.style.transform = "translateY(-100%)"
      slide.style.transition = "all ease 0.5s"
      shadow.style.transition = "all ease 0.3s"

    hr1.style.transition = "all ease 0.4s"
    hr2.style.transition = "all ease 0.4s"
    hr1.style.transform = "rotate(0deg)"
    hr2.style.transform = "rotate(0deg)"
    setTimeout(function(){
      hr1.style.transition = "all ease 0.2s"
      hr2.style.transition = "all ease 0.2s"
      hr1.style.top = "5px"
      hr2.style.top = "12px"
    },200)
    flag = 0
  }
})

