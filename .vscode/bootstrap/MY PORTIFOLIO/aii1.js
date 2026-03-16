/* SPEEDOMETER ANIMATION */

window.addEventListener("load",function(){

let needle=document.getElementById("needle");

let degree=-90;

let speed=setInterval(function(){

degree+=10;

needle.style.transform="rotate("+degree+"deg)";

if(degree>=90){

clearInterval(speed);

/* hide loader */

document.getElementById("loader").style.display="none";

/* show video */

document.getElementById("intro-video").style.display="block";

let video=document.getElementById("car-video");

video.play();

/* video end → portfolio */

video.onended=function(){

document.getElementById("intro-video").style.display="none";

document.getElementById("main-content").style.display="block";

};

}

},100);

});