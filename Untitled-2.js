/*==========================================
        كتابة اسم سعاد
==========================================*/

const nameText = "سعاد ";

const typing = document.getElementById("typing");

let i = 0;

function typeName(){

    if(i < nameText.length){

        typing.innerHTML += nameText.charAt(i);

        i++;

        setTimeout(typeName,180);

    }

}

setTimeout(typeName,4200);

/*==========================================
        عناصر الصفحة
==========================================*/

const intro = document.getElementById("intro");

const mainPage = document.getElementById("mainPage");

const enterBtn = document.getElementById("enterBtn");

/*==========================================
        زر الدخول
==========================================*/

enterBtn.addEventListener("click",()=>{

    intro.classList.add("hide");

    document.body.style.overflowY="auto";

    setTimeout(()=>{

        mainPage.classList.add("show");

    },700);

});

/*==========================================
        ظهور تدريجي للفيديوهات
==========================================*/

const cards=document.querySelectorAll(".video-card");

cards.forEach((card,index)=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    card.style.transition="1s";

    setTimeout(()=>{

        card.style.opacity="1";

        card.style.transform="translateY(0)";

    },1800+(index*350));

});
/*==========================================
        إنشاء الجزيئات المضيئة
==========================================*/

const particles = document.querySelector(".particles");

for (let i = 0; i < 70; i++) {

    const dot = document.createElement("span");

    const size = Math.random() * 5 + 2;

    dot.style.position = "absolute";
    dot.style.width = size + "px";
    dot.style.height = size + "px";
    dot.style.borderRadius = "50%";
    dot.style.background = "rgba(255,255,255,.9)";

    dot.style.left = Math.random() * 100 + "%";
    dot.style.top = Math.random() * 100 + "%";

    dot.style.opacity = Math.random();

    dot.style.animation = `float ${6 + Math.random() * 6}s linear infinite`;

    dot.style.animationDelay = `${Math.random() * 5}s`;

    particles.appendChild(dot);

}

/*==========================================
        نبضات حول القلب
==========================================*/

const heart = document.querySelector(".heart-svg");

setInterval(() => {

    heart.animate([

        {
            transform: "scale(1)"
        },

        {
            transform: "scale(1.12)"
        },

        {
            transform: "scale(1)"
        }

    ], {

        duration: 900

    });

}, 3000);

/*==========================================
        ظهور الرسالة
==========================================*/

const glass = document.querySelector(".glass");

glass.style.opacity = "0";
glass.style.transform = "translateY(40px)";
glass.style.transition = "1.2s";

enterBtn.addEventListener("click", () => {

    setTimeout(() => {

        glass.style.opacity = "1";
        glass.style.transform = "translateY(0)";

    }, 900);

});

/*==========================================
        منع تشغيل أكثر من فيديو
==========================================*/

const videos = document.querySelectorAll("video");

videos.forEach(video => {

    video.addEventListener("play", () => {

        videos.forEach(v => {

            if (v !== video) {

                v.pause();

            }

        });

    });

});