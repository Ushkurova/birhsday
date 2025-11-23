var l=[]
var number = 0;
function create_snow(){
    var s = document.createElement('div');
    s.classList.add('snow');
    var size = Math.random();
    s.style.fontSize = size * 25 + "px";
    s.style.left = Math.random()*100+"vw";
    s.style.animationDuration=35-size*25+"s";
    s.innerHTML = "❄";

    console.log('j');
        document.body.appendChild(s);
setTimeout(()=>{
    s.remove();
}, 8000);

}


setInterval(() => {
    create_snow();
}, 200);

