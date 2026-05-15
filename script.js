let istatus= document.querySelector("h5")
let btn = document.querySelector("#addfri")

let check = 0
btn.addEventListener("click", function(){
    if(check == 0){
        istatus.innerHTML= "Follow"
    istatus.style.color= "black"
    btn.innerHTML= "Unfollow"
    console.log("follow");
    check = 1
    }else{
        istatus.innerHTML= "Unfollow"
        istatus.style.color= "grey"
        btn.innerHTML= "Follow"
        check = 0
    }
})

let like= document.querySelector("#box")
let heart= document.querySelector("i")

like.addEventListener("dblclick", function(){
    heart.style.transform= "translate(-50%,-50%) scale(1)"
    heart.style.opacity= 0.8;
    setTimeout(function(){
        heart.style.opacity= 0;
        console.log("like");
    },1000);
    setTimeout(function(){
        heart.style.transform= 'translate(-50%,-50%) scale(0)'
    },2000);
} );
