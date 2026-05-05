
// function displayDate() {
// document.getElementById("demo").innerHTML = Date();
// document.getElementById("demo").style.color ="blue";
// }

// function displaySomethingcool(){
// document.getElementById("demo").innerHTML = "gavin gay";
// document.getElementById("demo").style.color ="red";
// }

// function hover(obj){
//     obj.innerHTML="Pegang pegang jierrr"
// }

// function nothover(obj){
//     obj.innerHTML="JOMOK KAU"
// }

// let x=0;
// function count(obj){
//     x=x+1;
//     obj.innerHTML=x
// }

const next= document.getElementsByClassName("next")[0];
const prev= document.getElementsByClassName("prev")[0];
const wrap=document.getElementsByClassName("img-wrap")[0];
const imgs=document.getElementsByClassName("img-wrap")[0].getElementsByTagName("img");
let idx=0;
function showImg(){
    if(idx>=imgs.length){
        idx=0;
    }
    if(idx<0){
        idx=imgs.length -1;
    }
    wrap.style.transform=`translateX(-${idx*100}%)`;
}

next.onclick=() => {
    idx++;
    showImg();
}

prev.onclick=() => {
    idx--;
    showImg();
}

setInterval(() => {
    idx++;
    showImg()
},3000)