// var h1=document.querySelector('h1')

// document.addEventListener('keydown',function(dets){
//  h1.innerHTML=dets.code


// })


var img=document.querySelector('img')

var numx=0
var numy=0

var rot=0

document.addEventListener('keydown',function(dets){


    if(dets.code=='ArrowRight'){
 
       numx +=10;
     img.style.left=numx+'px'
    }
   
    if(dets.code=='ArrowDown'){
 
       numy+=10;
     img.style.top=numy+'px'


    }
        if(dets.code=='ArrowLeft'){
 
       numx-=10;
     img.style.left=numx+'px'


    }

      if(dets.code=='ArrowUp'){
 
       numy-=10;
     img.style.top=numy+'px'


    }

  if(dets.key=='k'){
    rot+=90;
    img.style.rotate=rot+"deg"
  }
console.log(rot);


   
})