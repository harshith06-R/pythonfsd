window.addEventListener("load",function(){

// Loader 3 seconds
setTimeout(function(){

document.getElementById("loader").style.display="none";
document.getElementById("intro-video").style.display="block";

var video=document.getElementById("car-video");

// video finish ayyaka portfolio open
video.onended=function(){

document.getElementById("intro-video").style.display="none";
document.getElementById("main-content").style.display="block";

};

},5000);

});

const text=["Full Stack Developer","Frontend Developer","Car Enthusiast"];

let count=0;
let index=0;
let currentText="";
let letter="";

(function type(){

if(count===text.length){
count=0;
}

currentText=text[count];
letter=currentText.slice(0,++index);

document.getElementById("typing").textContent=letter;

if(letter.length===currentText.length){
count++;
index=0;
setTimeout(type,1000);
}else{
setTimeout(type,100);
}


})();;