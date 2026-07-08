const bow = document.getElementById("bow");
const lid = document.getElementById("lid");
const box = document.getElementById("box");
const message = document.getElementById("message");
const confetti = document.getElementById("confetti");

let opened = false;

bow.addEventListener("click", openGift);

function openGift(){

    if(opened) return;

    opened = true;

    // piccolo salto della scatola
    box.classList.add("jump");

    setTimeout(()=>{
        box.classList.remove("jump");
    },450);

    // apertura del coperchio
    setTimeout(()=>{
        lid.classList.add("open");
    },250);

    // coriandoli
    setTimeout(()=>{
        launchConfetti();
    },500);

    // messaggio
    setTimeout(()=>{
        message.classList.add("show");
    },800);

    // apertura PDF
    setTimeout(()=>{
        window.open("regalo.pdf","_blank");
    },2000);

}

function launchConfetti(){

    const colors = [
        "#E63946",
        "#F4A261",
        "#FFD166",
        "#06D6A0",
        "#118AB2",
        "#9B5DE5",
        "#FF66C4"
    ];

    for(let i=0;i<120;i++){

        const piece = document.createElement("div");

        piece.style.position="absolute";

        piece.style.left="50%";
        piece.style.top="38%";

        piece.style.width=random(5,10)+"px";
        piece.style.height=random(10,18)+"px";

        piece.style.background=
            colors[Math.floor(Math.random()*colors.length)];

        piece.style.borderRadius="2px";

        piece.style.opacity="1";

        piece.style.transform="translate(-50%,-50%)";

        confetti.appendChild(piece);

        animatePiece(piece);

    }

}

function animatePiece(piece){

    const angle=Math.random()*Math.PI*2;

    const distance=random(180,420);

    const x=Math.cos(angle)*distance;

    const y=Math.sin(angle)*distance-random(80,180);

    const rotation=random(360,1080);

    piece.animate(

        [

            {

                transform:
                "translate(-50%,-50%) rotate(0deg)",

                opacity:1

            },

            {

                transform:
                `translate(${x}px,${y}px)
                 rotate(${rotation}deg)`,

                opacity:1,

                offset:.7

            },

            {

                transform:
                `translate(${x}px,${y+250}px)
                 rotate(${rotation+360}deg)`,

                opacity:0

            }

        ],

        {

            duration:
            2500+Math.random()*1200,

            easing:"ease-out",

            fill:"forwards"

        }

    );

    setTimeout(()=>{

        piece.remove();

    },3800);

}

function random(min,max){

    return Math.random()*(max-min)+min;

}