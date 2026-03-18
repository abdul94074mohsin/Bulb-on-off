// document.getElementById("img");
document.getElementById("text").innerHTML="of";
document.getElementById("of").style.backgroundColor="rgb(245, 188,0)"
document.getElementById("of").style.color="white";


document.getElementById("on").addEventListener("click",function myfun(){


    document.getElementById("img").src="bulb on.jpg";
    document.getElementById("text").innerHTML="on";
    document.getElementById("on").style.backgroundColor="rgb(245, 188, 0)"
    document.getElementById("on").style.color="white";
    document.getElementById("of").style.backgroundColor="white"
    document.getElementById("of").style.color="black";
});

document.getElementById("of").addEventListener("click",function myfun(){




    document.getElementById("img").src="bulb of.jpg";
    document.getElementById("text").innerHTML="of";
    document.getElementById("of").style.backgroundColor="rgb(245, 188,0)"
    document.getElementById("of").style.color="white";
    document.getElementById("on").style.backgroundColor="white";
    document.getElementById("on").style.color="black";



});