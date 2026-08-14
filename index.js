let rock=document.querySelector(".rock");
let paper=document.querySelector(".paper");
let scissor=document.querySelector(".scissor");
let outer=document.querySelector(".outer");
let rock_c="assets/rock.png";
let paper_c="assets/paper.png";
let scissor_c="assets/scissor.png";
let player_img=document.querySelector(".player_img");
let comp_img=document.querySelector(".comp_img");
let inner=document.querySelector(".inner");
let img2=document.querySelector(".img2");
let show_score=document.querySelector(".score");
let score=0;
rock.addEventListener("mouseenter",()=>{
    rock.style.border="2px solid red";
})
rock.addEventListener("mouseleave",()=>{
    rock.style.border="none";
})
rock.addEventListener("click",()=>{
outer.style.top="0px";
let win=game(rock_c);
winner(win);
})
paper.addEventListener("mouseenter",()=>{
    paper.style.border="2px solid red"
})
paper.addEventListener("mouseleave",()=>{
    paper.style.border="none"
})
paper.addEventListener("click",()=>{
    outer.style.top="0px";
    let win=game(paper_c);
    winner(win);
    })
scissor.addEventListener("mouseenter",()=>{
    scissor.style.border="2px solid red"
})
scissor.addEventListener("mouseleave",()=>{
    scissor.style.border="none"
})
scissor.addEventListener("click",()=>{
    outer.style.top="0px";
    let win=game(scissor_c);
    winner(win);
    })
function comp_chance(){
    return Math.floor(Math.random()*3)
}
function game(player){
    if(player==paper_c){player_img.style.left="-100px"}
    let comp=comp_chance();
    let items=[paper_c,scissor_c,rock_c];
    comp=items[comp];
    player_img.src=player;
    setTimeout(()=>{comp_img.src=comp
        comp_img.style.left="340px"
    },1000);
    if(player!=comp){        
        if(player==rock_c && comp==paper_c){return "c"}
        if(player==rock_c && comp==scissor_c){return "p"}
        if(player==paper_c && comp==rock_c){return "p"}
        if(player==paper_c && comp==scissor_c){return "c"}
        if(player==scissor_c && comp==rock_c){return "c"}
        if(player==scissor_c && comp==paper_c){return "p"}
    }

}
function winner(win){
    if(win=="p"){
        setTimeout(()=>{
            setTimeout(()=>{inner.style.display="none"},1000);
            setTimeout(()=>{img2.style.backgroundImage="url('assets/you_win.jpg')"},1000)
        },1000)
        score++;
    }
    else if(win=="c"){
        setTimeout(()=>{
            setTimeout(()=>{inner.style.display="none"},1000);
            setTimeout(()=>{img2.style.backgroundImage="url('assets/you_lose.jpg')"},1000)
        },1000)
    }
    else{
        setTimeout(()=>{
            setTimeout(()=>{inner.style.display="none"},1000);
            setTimeout(()=>{img2.style.backgroundImage="url('assets/you_tie.jpg')"},1000)
        },1000)
    }
    setTimeout(()=>{outer.style.top="-800px";
        setTimeout(()=>{img2.style.backgroundImage="url('assets/vs_rps.jpg')";
        inner.style.display="block";
    comp_img.src="assets/loading-42.gif";
    comp_img.style.left="300px";
    show_score.innerText=score;
    player_img.style.left="-80px"
},300)
    },3700);
}