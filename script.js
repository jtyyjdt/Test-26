/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-A
Core Engine
Part 1/5
======================================================*/

"use strict";

/*======================================================
CONFIGURATION
======================================================*/

const CONFIG = Object.freeze({

APP_NAME: "K & K Birthday Website V4 Ultimate",

VERSION: "4.0.0",

TARGET_FPS: 60,

LOADER_DURATION: 11000,

PAGE_TRANSITION: 1000,

HEART_INTERVAL: 1200,

SPARKLE_INTERVAL: 700,

DEBUG: true

});

/*======================================================
APPLICATION STATE
======================================================*/

const STATE = {

loaded: false,

musicPlaying: false,

currentScreen: "welcomeScreen",

loaderProgress: 0,

loaderAnimation: null,

transitionRunning: false,

heartsRunning: false,

sparklesRunning: false,

animationFrame: null

};

/*======================================================
DOM CACHE
======================================================*/

const DOM = {

loader: document.getElementById("loader"),

loaderFill: document.getElementById("loaderFill"),

loaderPercent: document.getElementById("loaderPercent"),

app: document.getElementById("app"),

music: document.getElementById("bgMusic"),

musicButton: document.getElementById("musicButton"),

restartButton: document.getElementById("restartJourney"),

transition: document.getElementById("pageTransition"),

hearts: document.getElementById("floatingHearts"),

sparkles: document.getElementById("floatingSparkles"),

screens: [...document.querySelectorAll(".screen")],

nextButtons: [...document.querySelectorAll("[data-next]")]

};

/*======================================================
UTILITY FUNCTIONS
======================================================*/

const raf = window.requestAnimationFrame.bind(window);

const caf = window.cancelAnimationFrame.bind(window);

const clamp = (value, min, max) =>

Math.min(max, Math.max(min, value));

const qs = selector =>

document.querySelector(selector);

const qsa = selector =>

[...document.querySelectorAll(selector)];

function debug(...message){

if(CONFIG.DEBUG){

console.log(

"[K&K]",

...message

);

}

}

/*======================================================
INITIAL VALIDATION
======================================================*/

function validateDOM(){

const required = [

DOM.loader,

DOM.loaderFill,

DOM.loaderPercent,

DOM.app

];

return required.every(Boolean);

}

/*======================================================
BOOT
======================================================*/

function boot(){

    debug("Core Engine Ready");

}

/*======================================================
LOADER ENGINE
======================================================*/

function updateLoader(progress){

STATE.loaderProgress = clamp(progress,0,100);

if(DOM.loaderFill){

DOM.loaderFill.style.transition = "width .2s ease";
DOM.loaderFill.style.width = STATE.loaderProgress + "%";

}

if(DOM.loaderPercent){

DOM.loaderPercent.textContent = Math.floor(STATE.loaderProgress) + "%";

}

}
/*======================================================
SHOW APPLICATION
======================================================*/

function revealApplication(){

    STATE.loaded = true;

    if(loaderMessageInterval){
        clearInterval(loaderMessageInterval);
        loaderMessageInterval = null;
    }

    if(DOM.loader){

        DOM.loader.classList.add("hidden");

        setTimeout(()=>{

    DOM.loader.style.opacity="0";
    DOM.loader.style.pointerEvents="none";

},1200);

setTimeout(()=>{

    DOM.loader.style.display="none";

},1800);

    }

    if(DOM.app){

        DOM.app.style.display = "block";
DOM.app.style.opacity = "0";

requestAnimationFrame(()=>{

DOM.app.style.transition = "opacity .8s ease";
DOM.app.style.opacity = "1";

});

    }

    DOM.screens.forEach(screen=>{

    screen.classList.remove("active");
    screen.style.display="none";

});

const welcome=document.getElementById("welcomeScreen");

if(welcome){

    welcome.style.display="flex";
    welcome.classList.add("active");

    STATE.currentScreen="welcomeScreen";

}

    debug("Application Loaded");

}
/*======================================================
LOADER ANIMATION
======================================================*/

function startLoader(){

    updateLoader(0);

    const startTime = performance.now();

    function animate(now){

        let t = (now - startTime) / CONFIG.LOADER_DURATION;

        if(t > 1){
            t = 1;
        }

        const progress = (1 - Math.pow(1 - t, 2)) * 100;

        updateLoader(Math.floor(progress));

        if(t < 1){

            requestAnimationFrame(animate);

        }else{

            updateLoader(100);
            revealApplication();

        }

    }

    requestAnimationFrame(animate);

}

/*======================================================
SCREEN SYSTEM
======================================================*/

function showScreen(id){

    if(!id) return;

    DOM.screens.forEach(screen=>{

    screen.classList.remove("active");
    screen.style.display = "none";

});

const target = document.getElementById(id);

if(target){

    target.style.display = "flex";
    target.classList.add("active");

    requestAnimationFrame(()=>{

        target.style.opacity = "1";
        target.style.transform = "translateY(0)";

    });

    STATE.currentScreen = id;

}

}

/*======================================================
BUTTON NAVIGATION
======================================================*/

function initializeNavigation(){

DOM.nextButtons.forEach(button=>{

button.addEventListener(

"click",

()=>{

const next=

button.dataset.next;

if(next){

changeScreen(next);

}

}

);

});

}

/*======================================================
APPLICATION START
======================================================*/

function startApplication(){

    debug("Starting Application...");

  // initializeNavigation();
    initializePremiumNavigation();

    initializeTypewriter();

    initializeLoaderMessages();
    updateRelationshipCounter();
    animateLoveMeter();

    initializeButtonEffects();
    initializeGlassCards();
    initializeTextGlow();

    startScheduler();

    startLoader();

}
/*======================================================
BOOT UPDATE
======================================================*/

document.addEventListener("DOMContentLoaded", () => {

    boot();

    startApplication();

    debug("K & K Foundation Started");

});
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-A
Part 3/5
Typewriter + Premium Navigation + Transition Engine
======================================================*/

/*======================================================
PREMIUM ANIMATION ENGINE
======================================================*/

const AnimationEngine = {

    duration: 700,

    ease(t){

        return t<.5

        ?4*t*t*t

        :1-Math.pow(-2*t+2,3)/2;

    },

    animate({

        duration=700,

        draw

    }){

        const start=performance.now();

        function frame(time){

            let progress=(time-start)/duration;

            if(progress>1) progress=1;

            draw(

                AnimationEngine.ease(progress)

            );

            if(progress<1){

                requestAnimationFrame(frame);

            }

        }

        requestAnimationFrame(frame);

    }

};


/*======================================================
TYPEWRITER ENGINE
======================================================*/

const TYPEWRITER = {

speed:35,

running:false

};

async function typeWriter(element){

if(!element) return;

if(element.dataset.typed==="true") return;

TYPEWRITER.running=true;

const text=element.textContent.trim();

element.textContent="";

for(let i=0;i<text.length;i++){

element.textContent+=text.charAt(i);

await new Promise(resolve=>setTimeout(resolve,TYPEWRITER.speed));

}

element.dataset.typed="true";

TYPEWRITER.running=false;

}

/*======================================================
PAGE TRANSITION ENGINE
======================================================*/

function startTransition(){

if(!DOM.transition) return;

STATE.transitionRunning=true;

DOM.transition.classList.add("active");

}

function endTransition(){

if(!DOM.transition) return;

setTimeout(()=>{

DOM.transition.classList.remove("active");

STATE.transitionRunning=false;

},CONFIG.PAGE_TRANSITION);

}


/*======================================================
PREMIUM SCREEN SWITCH
======================================================*/

function changeScreen(nextId){

    if(nextId===STATE.currentScreen) return;
    if(STATE.transitionRunning) return;

    STATE.transitionRunning=true;

    startTransition();

    setTimeout(()=>{

        DOM.screens.forEach(screen=>{

            screen.classList.remove("active");
            screen.style.display="none";
            screen.style.opacity="0";
            screen.style.transform="translateY(40px) scale(.94)";
            screen.style.filter="blur(10px)";

        });

        const target=document.getElementById(nextId);

        if(target){

            target.style.display="flex";
            target.classList.add("active");

            target.style.opacity="0";
            target.style.transform="translateY(45px) scale(.92)";
            target.style.filter="blur(10px)";

            STATE.currentScreen=nextId;

            target.style.visibility="visible";

            const paragraphs=target.querySelectorAll("p");
            paragraphs.forEach(typeWriter);

            requestAnimationFrame(()=>{

                window.scrollTo({
                    top:0,
                    behavior:"smooth"
                });

            });

            AnimationEngine.animate({

                duration:950,

                draw(progress){

                    const ease=1-Math.pow(1-progress,3);

                    target.style.opacity=ease;

                    target.style.transform=
                    `translateY(${40-(40*ease)}px)
                    scale(${0.94+(0.06*ease)})`;

                    target.style.filter=
                    `blur(${10-(10*ease)}px)`;

                }

            });

        }

        endTransition();

        STATE.transitionRunning=false;

    },400);

}

/*======================================================
UPGRADE NAVIGATION
======================================================*/

function initializePremiumNavigation(){

DOM.nextButtons.forEach(button=>{

button.addEventListener("click",()=>{

const next=button.dataset.next;

if(next){

changeScreen(next);

}

});

});

}

/*======================================================
WELCOME TYPEWRITER
======================================================*/

function initializeTypewriter(){

const first=document.querySelector(

"#welcomeScreen p"

);

if(first){

typeWriter(first);

}

}

/*======================================================
UPDATE START
======================================================*/

/*======================================================
Module 02-A
Part 4/5
Effects Engine
======================================================*/

/*======================================================
FLOATING HEARTS
======================================================*/

function createHeart(){

if(!DOM.hearts) return;

const heart=document.createElement("div");

heart.className="heart";

const hearts=["❤️","💖","💕","💗","💘","💝"];

heart.innerHTML=hearts[
Math.floor(Math.random()*hearts.length)
];

heart.style.left=(Math.random()*100)+"%";

heart.style.fontSize=(14+Math.random()*18)+"px";

heart.style.animationDuration=(10+Math.random()*6)+"s";

heart.style.animationDelay=(Math.random()*1.5)+"s";

heart.style.opacity=(0.25+Math.random()*0.35);

heart.style.filter=`blur(${Math.random()*0.4}px)`;

heart.style.transform=`rotate(${Math.random()*40-20}deg)`;

DOM.hearts.appendChild(heart);

heart.addEventListener("animationend",()=>{

heart.remove();

});

}


function createBalloon(){

const balloon=document.createElement("div");

balloon.className="balloon";

const colors=[

"#ff4f93",

"#ffd700",

"#00e5ff",

"#9d7bff",

"#7dff8f"

];

balloon.style.background=

colors[Math.floor(Math.random()*colors.length)];

balloon.style.left=

(Math.random()*100)+"vw";

balloon.style.bottom="-120px";

balloon.style.animationDuration=

(8+Math.random()*5)+"s";

document.body.appendChild(balloon);

balloon.addEventListener(

"animationend",

()=>{

balloon.remove();

}

);

}

function createConfetti(){

const confetti=document.createElement("div");

confetti.className="confetti";

const colors=[
"#ff4f93",
"#ffd700",
"#00e5ff",
"#9d7bff",
"#7dff8f",
"#ffffff"
];

confetti.style.background=
colors[Math.floor(Math.random()*colors.length)];

confetti.style.left=(Math.random()*100)+"vw";
confetti.style.top="-20px";

confetti.style.animationDuration=
(4+Math.random()*3)+"s";

document.body.appendChild(confetti);

confetti.addEventListener("animationend",()=>{

confetti.remove();

});

}


/*======================================================
ROSE PETALS
======================================================*/

function createPetal(){

const container=

document.getElementById("floatingPetals");

if(!container) return;

const petal=document.createElement("div");

petal.className="heart";

petal.innerHTML="🌸";

petal.style.left=Math.random()*100+"%";

petal.style.animationDuration=

(7+Math.random()*4)+"s";

petal.style.fontSize=

(14+Math.random()*12)+"px";

container.appendChild(petal);

setTimeout(()=>{

petal.remove();

},10000);

}

/*======================================================
SPARKLES
======================================================*/

function createSparkle(){

    if(!DOM.sparkles) return;

    // Limit sparkles
    if(DOM.sparkles.children.length > 80){
        DOM.sparkles.firstElementChild.remove();
    }

    const sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.style.left=Math.random()*100+"%";
    sparkle.style.top=Math.random()*100+"%";

    DOM.sparkles.appendChild(sparkle);

    setTimeout(()=>{
        sparkle.remove();
    },2000);

}

/*======================================================
SHOOTING STAR
======================================================*/

function createShootingStar(){

const container=

document.getElementById("shootingStars");

if(!container) return;

const star=document.createElement("div");

star.className="shootingStar";

star.style.left=

Math.random()*80+"%";

star.style.top=

Math.random()*25+"%";

container.appendChild(star);

setTimeout(()=>{

star.remove();

},2500);

}

/*======================================================
HEART BURST
======================================================*/

function heartBurst(x,y){

for(let i=0;i<10;i++){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=x+"px";

heart.style.top=y+"px";

heart.style.zIndex="99999";

heart.style.pointerEvents="none";

heart.animate([

{

transform:"translate(0,0) scale(.3)",

opacity:1

},

{

transform:

`translate(${(Math.random()-0.5)*180}px,
${(Math.random()-0.5)*180}px)
scale(1.3)`,

opacity:0

}

],{

duration:900,

easing:"ease-out"

});

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},900);

}

}

/*======================================================
BUTTON EFFECT
======================================================*/

document.addEventListener("click",(e)=>{

if(

e.target.closest("button")

){

heartBurst(

e.clientX,

e.clientY

);

}

});

/*======================================================
END OF PART 4
======================================================*/
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-A
Part 5A
Music • Gift • Cake • Restart
======================================================*/

/*======================================================
MUSIC ENGINE
======================================================*/

function playMusic(){

if(!DOM.music) return;

DOM.music.volume=0;

DOM.music.play().catch(()=>{});

let volume=0;

const fade=setInterval(()=>{

volume+=0.05;

DOM.music.volume=Math.min(volume,1);

if(volume>=1){

clearInterval(fade);

STATE.musicPlaying=true;

}

},120);

}

function pauseMusic(){

if(!DOM.music) return;

let volume=DOM.music.volume;

const fade=setInterval(()=>{

volume-=0.05;

DOM.music.volume=Math.max(volume,0);

if(volume<=0){

clearInterval(fade);

DOM.music.pause();

STATE.musicPlaying=false;

}

},100);

}

if(DOM.musicButton){

DOM.musicButton.addEventListener("click",()=>{

if(STATE.musicPlaying){

pauseMusic();

DOM.musicButton.textContent="🎵";

}else{

playMusic();

DOM.musicButton.textContent="⏸";

}

});

}

/*======================================================
GIFT ANIMATION
======================================================*/

const gift=document.getElementById("giftBox");

if(gift){

gift.addEventListener("click",()=>{

gift.animate([

{transform:"scale(1) rotate(0deg)"},

{transform:"scale(1.15) rotate(-8deg)"},

{transform:"scale(.92) rotate(8deg)"},

{transform:"scale(1.22) rotate(-4deg)"},

{transform:"scale(1)"}

],{

duration:1300,

easing:"cubic-bezier(.22,1,.36,1)"

});

navigator.vibrate?.([80,40,80]);

heartBurst(

window.innerWidth/2,

window.innerHeight/2

);

for(let i=0;i<60;i++){

setTimeout(createHeart,i*25);

}

for(let i=0;i<35;i++){

setTimeout(createSparkle,i*40);

}

});

}


/*======================================================
CAKE CELEBRATION
======================================================*/

const cake=document.getElementById("birthdayCake");

if(cake){

cake.addEventListener("click",()=>{

cake.animate([

{transform:"scale(1)"},

{transform:"scale(1.12) rotate(-2deg)"},

{transform:"scale(.96) rotate(2deg)"},

{transform:"scale(1.08)"},

{transform:"scale(1)"}

],{

duration:1200,

easing:"cubic-bezier(.22,1,.36,1)"

});

navigator.vibrate?.(120);

heartBurst(

window.innerWidth/2,

window.innerHeight/2

);

for(let i=0;i<80;i++){

setTimeout(createHeart,i*18);

}

for(let i=0;i<60;i++){

setTimeout(createSparkle,i*25);

}

for(let i=0;i<12;i++){

setTimeout(createShootingStar,i*180);

}

});

}

/*======================================================
RESTART JOURNEY
======================================================*/

if(DOM.restartButton){

DOM.restartButton.addEventListener("click",()=>{

changeScreen("welcomeScreen");

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}

/*======================================================
AUTO MUSIC
======================================================*/

document.addEventListener(

"click",

function firstInteraction(){

if(!STATE.musicPlaying){

playMusic();

}

document.removeEventListener(

"click",

firstInteraction

);

},

{once:true}

);

debug("Music Engine Ready");
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-A
Part 5B-1
Loader Messages • Love Meter • Relationship Counter
======================================================*/

/*======================================================
LOADER ROTATING MESSAGES
======================================================*/

const LOADER_MESSAGES=[

"Preparing Something Magical... ❤️",

"Collecting Beautiful Memories... ✨",

"Wrapping Your Birthday Surprise... 🎁",

"Filling Every Page With Love... 💖",

"Almost Ready... 🌸",

"Welcome My Princess ❤️"

];

let loaderMessageIndex=0;
let loaderMessageInterval=null;

function initializeLoaderMessages(){

const loaderText=

document.querySelector("#loader p");

if(!loaderText) return;

loaderText.textContent=

LOADER_MESSAGES[0];

loaderMessageInterval=

setInterval(()=>{

loaderMessageIndex++;

if(

loaderMessageIndex>=

LOADER_MESSAGES.length

){

loaderMessageIndex=0;

}

loaderText.textContent=

LOADER_MESSAGES[loaderMessageIndex];

},1000);

}

/*======================================================
LOVE METER ENGINE
======================================================*/

const LOVE_METER={

current:0,

target:100

};

function animateLoveMeter(){

const meter=

document.getElementById("loveMeterFill");

const text=

document.getElementById("loveMeterText");

if(!meter||!text) return;

meter.style.transition = "width .35s ease";

LOVE_METER.current=0;

const interval=setInterval(()=>{

LOVE_METER.current++;

meter.style.width=

LOVE_METER.current+"%";

text.textContent=

LOVE_METER.current+"%";

if(

LOVE_METER.current>=

LOVE_METER.target

){

clearInterval(interval);

text.textContent=

"Infinite ❤️";

}

},35);

}

/*======================================================
RELATIONSHIP COUNTER
======================================================*/

const RELATIONSHIP_START=

new Date(

"2026-01-11T00:00:00"

);

function updateRelationshipCounter(){

const box=

document.getElementById(

"relationshipCounter"

);

if(!box) return;

const now=new Date();

const diff=

now-

RELATIONSHIP_START;

const days=

Math.floor(

diff/86400000

);

const hours=

Math.floor(

(diff%86400000)/3600000

);

const minutes=

Math.floor(

(diff%3600000)/60000

);

box.textContent=

`${days} Days • ${hours} Hours • ${minutes} Minutes ❤️`;

}

setInterval(

updateRelationshipCounter,

60000

);

/*======================================================
START MODULE
======================================================*/

/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-B
Part 1/6
Premium UI Engine
======================================================*/

/*======================================================
RIPPLE CLICK EFFECT
======================================================*/

function createRipple(button,event){

const ripple=document.createElement("span");

ripple.className="ripple";

const rect=button.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";
ripple.style.height=size+"px";

ripple.style.left=
(event.clientX-rect.left-size/2)+"px";

ripple.style.top=
(event.clientY-rect.top-size/2)+"px";

button.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

}

/*======================================================
BUTTON EFFECTS
======================================================*/

function initializeButtonEffects(){

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",(event)=>{

createRipple(button,event);

});

button.addEventListener("mouseenter",()=>{

button.animate([

{

transform:"translateY(0) scale(1)"

},

{

transform:"translateY(-4px) scale(1.04)"

}

],{

duration:250,

fill:"forwards"

});

});

button.addEventListener("mouseleave",()=>{

button.animate([

{

transform:"translateY(-4px) scale(1.04)"

},

{

transform:"translateY(0) scale(1)"

}

],{

duration:250,

fill:"forwards"

});

});

});

}

/*======================================================
CARD FLOAT EFFECT
======================================================*/

function initializeGlassCards(){

document.querySelectorAll(".glassCard").forEach(card=>{

card.addEventListener("mousemove",(event)=>{

const rect=card.getBoundingClientRect();

const x=

(event.clientX-rect.left)/rect.width;

const y=

(event.clientY-rect.top)/rect.height;

const rotateY=(x-.5)*8;

const rotateX=(.5-y)*8;

card.style.transform=

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-6px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="";

});

});

}

/*======================================================
TEXT GLOW LOOP
======================================================*/

function initializeTextGlow(){

const titles=document.querySelectorAll(

"h1,h2"

);

setInterval(()=>{

titles.forEach(title=>{

title.animate([

{

textShadow:

"0 0 8px rgba(255,120,180,.2)"

},

{

textShadow:

"0 0 28px rgba(255,120,180,.8)"

},

{

textShadow:

"0 0 8px rgba(255,120,180,.2)"

}

],{

duration:2500

});

});

},2600);

}

/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-B
Part 2/6
Galaxy Ambient Engine
======================================================*/

/*======================================================
AMBIENT LIGHT ORBS
======================================================*/

function createLightOrb(){

const container=document.getElementById("backgroundEngine");

if(!container) return;

const orb=document.createElement("div");

orb.className="lightOrb";

orb.style.left=Math.random()*100+"%";
orb.style.top=Math.random()*100+"%";

const size=120+Math.random()*220;

orb.style.width=size+"px";
orb.style.height=size+"px";

orb.style.animationDuration=

(14+Math.random()*10)+"s";

container.appendChild(orb);

setTimeout(()=>{

orb.remove();

},25000);

}

/*======================================================
GALAXY DUST
======================================================*/

function createGalaxyDust(){

const container=document.getElementById("backgroundEngine");

if(!container) return;

const dust=document.createElement("div");

dust.className="galaxyDust";

dust.style.left=Math.random()*100+"%";
dust.style.top=Math.random()*100+"%";

dust.style.animationDuration=

(8+Math.random()*8)+"s";

container.appendChild(dust);

setTimeout(()=>{

dust.remove();

},16000);

}

/*======================================================
PREMIUM SHOOTING STAR
======================================================*/

function createPremiumStar(){

const container=

document.getElementById("shootingStars");

if(!container) return;

const star=document.createElement("div");

star.className="premiumStar";

star.style.left=

Math.random()*70+"%";

star.style.top=

Math.random()*25+"%";

star.style.animationDuration=

(1.5+Math.random())+"s";

container.appendChild(star);

setTimeout(()=>{

star.remove();

},3000);

}

/*======================================================
MOON GLOW PULSE
======================================================*/

function animateAurora(){

const aurora=

document.getElementById("auroraLayer");

if(!aurora) return;

aurora.animate([

{

filter:"blur(140px)",

opacity:.35

},

{

filter:"blur(180px)",

opacity:.55

},

{

filter:"blur(140px)",

opacity:.35

}

],{

duration:10000,

iterations:Infinity

});

}

/*======================================================
BACKGROUND PARALLAX
======================================================*/

document.addEventListener(

"mousemove",

(event)=>{

const x=

(event.clientX/window.innerWidth-.5)*12;

const y=

(event.clientY/window.innerHeight-.5)*12;

const bg=

document.getElementById("backgroundEngine");

if(bg){

bg.style.transform=

`translate(${x}px,${y}px)`;

}

});

/*======================================================
START AMBIENT ENGINE
======================================================*/

setInterval(createLightOrb,5000);

setInterval(createGalaxyDust,1500);

setInterval(createPremiumStar,14000);

animateAurora();

debug(

"Galaxy Ambient Engine Ready"

);
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-B
Part 3/6
Cinematic Fireworks Engine
======================================================*/

/*======================================================
FIREWORK ENGINE
======================================================*/

const FIREWORKS=[];

function launchFirework(){

const canvas=document.getElementById("effectCanvas");

if(!canvas) return;

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

const x=Math.random()*canvas.width*0.9+50;
const y=canvas.height+20;

FIREWORKS.push({

x:x,
y:y,

targetY:

80+Math.random()*250,

speed:

7+Math.random()*2,

exploded:false,

particles:[]

});

}

/*======================================================
EXPLOSION
======================================================*/

function explodeFirework(firework){

const colors=[

"#ff4f93",

"#ffd700",

"#00e5ff",

"#ffffff",

"#ff8fc0",

"#9d7bff",

"#7dff8f",

"#ff7b54"

];

for(let i=0;i<180;i++){

const angle=

(Math.PI*2/90)*i;

const speed=

2+Math.random()*8;

firework.particles.push({

x:firework.x,

y:firework.targetY,

vx:Math.cos(angle)*speed,

vy:Math.sin(angle)*speed,

alpha:1,

color:

colors[

Math.floor(

Math.random()*colors.length

)

]

});

}

firework.exploded=true;

}

/*======================================================
DRAW
======================================================*/

function renderFireworks(){

const canvas=document.getElementById("effectCanvas");

if(!canvas) return;

const ctx=canvas.getContext("2d");

ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);

FIREWORKS.forEach((fw,index)=>{

if(!fw.exploded){

fw.y-=fw.speed;

ctx.beginPath();

ctx.arc(

fw.x,

fw.y,

3,

0,

Math.PI*2

);

ctx.fillStyle="#ffffff";

ctx.fill();

if(fw.y<=fw.targetY){

explodeFirework(fw);

}

}else{

fw.particles.forEach(p=>{

p.x+=p.vx;

p.y+=p.vy;

p.vy+=0.03;

p.alpha-=0.012;

ctx.globalAlpha=

Math.max(

p.alpha,

0

);

ctx.beginPath();

ctx.arc(

p.x,

p.y,

2,

0,

Math.PI*2

);

ctx.fillStyle=p.color;

ctx.fill();

});

ctx.globalAlpha=1;

fw.particles=

fw.particles.filter(

p=>p.alpha>0

);

if(fw.particles.length===0){

FIREWORKS.splice(index,1);

}

}

});

requestAnimationFrame(

renderFireworks

);

}

/*======================================================
ENDING CELEBRATION
======================================================*/

function startEndingFireworks(){

for(let i=0;i<12;i++){

setTimeout(

launchFirework,

i*700

);

}

}

/*======================================================
AUTO START ON END PAGE
======================================================*/

const oldChangeScreen=changeScreen;

changeScreen=function(nextId){

oldChangeScreen(nextId);

if(nextId==="endingScreen"){

setTimeout(

startEndingFireworks,

1000

);

}

};

renderFireworks();

debug(

"Cinematic Fireworks Ready"

);
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-B
Part 4/6
Luxury Interaction Engine
======================================================*/

/*======================================================
LUXURY CURSOR TRAIL
======================================================*/

function createCursorSparkle(x,y){

const sparkle=document.createElement("div");

sparkle.className="cursorSparkle";

sparkle.style.left=x+"px";
sparkle.style.top=y+"px";

document.body.appendChild(sparkle);

sparkle.animate([

{
transform:"translate(-50%,-50%) scale(.2)",
opacity:1
},

{
transform:`translate(${(Math.random()-0.5)*80}px,
${(Math.random()-0.5)*80}px)
scale(1.6)`,
opacity:0
}

],{

duration:900,
easing:"ease-out"

});

setTimeout(()=>{

sparkle.remove();

},900);

}

/*======================================================
MOUSE MOVE
======================================================*/

let sparkleTimer=0;

document.addEventListener("mousemove",(e)=>{

const now=Date.now();

if(now-sparkleTimer<35) return;

sparkleTimer=now;

createCursorSparkle(

e.clientX,

e.clientY

);

});

/*======================================================
TOUCH SUPPORT
======================================================*/

document.addEventListener("touchmove",(e)=>{

const touch=e.touches[0];

if(!touch) return;

createCursorSparkle(

touch.clientX,

touch.clientY

);

},{passive:true});

/*======================================================
INTERACTIVE CARD GLOW
======================================================*/

document.querySelectorAll(".glassCard").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;
const y=e.clientY-rect.top;

card.style.background=

`radial-gradient(circle at ${x}px ${y}px,
rgba(255,255,255,.16),
rgba(255,255,255,.08) 40%,
rgba(255,255,255,.05) 70%)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="";

});

});

/*======================================================
BUTTON PARTICLES
======================================================*/

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("mouseenter",()=>{

for(let i=0;i<8;i++){

setTimeout(()=>{

const rect=

button.getBoundingClientRect();

createCursorSparkle(

rect.left+

Math.random()*rect.width,

rect.top+

Math.random()*rect.height

);

},i*35);

}

});

});

/*======================================================
AMBIENT BACKGROUND MOTION
======================================================*/

document.addEventListener("mousemove",(e)=>{

const bg=document.getElementById("backgroundEngine");

if(!bg) return;

const x=

(e.clientX/window.innerWidth-.5)*10;

const y=

(e.clientY/window.innerHeight-.5)*10;

bg.style.transform=

`translate(${x}px,${y}px)`;

});

debug("Luxury Interaction Engine Ready");
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-B
Part 5/6 (A)
Ultra Fireworks Engine
======================================================*/

/*======================================================
FIREWORK ENGINE
======================================================*/

const FIREWORK_SHOW={

running:false,

colors:[

"#ff4f93",
"#ff8fc0",
"#ffd6e7",
"#ffffff",
"#ffd700",
"#7df9ff",
"#9b7bff"

]

};

/*======================================================
CREATE PARTICLE
======================================================*/

function createFireworkParticle(x,y,color){

const p=document.createElement("div");

p.className="fireworkParticle";

p.style.left=x+"px";
p.style.top=y+"px";

p.style.background=color;
p.style.boxShadow=`0 0 15px ${color}`;

document.body.appendChild(p);

const angle=Math.random()*Math.PI*2;
const distance=120+Math.random()*140;

const dx=Math.cos(angle)*distance;
const dy=Math.sin(angle)*distance;

p.animate([

{

transform:"translate(-50%,-50%) scale(.2)",

opacity:1

},

{

transform:

`translate(${dx}px,${dy}px)
scale(1.15)`,

opacity:0

}

],{

duration:1500,

easing:"cubic-bezier(.18,.75,.25,1)"

});

setTimeout(()=>{

p.remove();

},1500);

}

/*======================================================
SINGLE EXPLOSION
======================================================*/

function explodeFirework(x,y){

const color =
FIREWORK_SHOW.colors[
Math.floor(
Math.random() * FIREWORK_SHOW.colors.length
)
];


for(let i=0;i<70;i++){

createFireworkParticle(

x,

y,

color

);

}

}

/*======================================================
HEART EXPLOSION
======================================================*/

function heartExplosion(x,y){

for(let i=0;i<25;i++){

const heart=document.createElement("div");

heart.className="fireworkHeart";

heart.innerHTML="❤️";

heart.style.left=x+"px";

heart.style.top=y+"px";

document.body.appendChild(heart);

const angle=(Math.PI*2/25)*i;

const radius=100;

heart.animate([

{

transform:"translate(-50%,-50%) scale(.4)",

opacity:1

},

{

transform:

`translate(${Math.cos(angle)*radius}px,
${Math.sin(angle)*radius}px)
scale(1.4)`,

opacity:0

}

],{

duration:1700,

easing:"ease-out"

});

setTimeout(()=>{

heart.remove();

},1700);

}

}

/*======================================================
FLASH EFFECT
======================================================*/

function fireworkFlash(){

const flash=document.createElement("div");

flash.className="fireworkFlash";

document.body.appendChild(flash);

setTimeout(()=>{

flash.remove();

},450);

}

debug("Ultra Firework Engine Loaded");
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-B
Part 5/6 (B)
Grand Finale Fireworks
======================================================*/

/*======================================================
AUTO FIREWORK
======================================================*/

function launchGrandFirework(){

const colors=[
"#ff4f93",
"#ffd700",
"#00e5ff",
"#9d7bff",
"#ffffff",
"#ff7b54",
"#7dff8f"
];

const bursts=3+Math.floor(Math.random()*3);

for(let b=0;b<bursts;b++){

setTimeout(()=>{

const x=
120+Math.random()*(window.innerWidth-240);

const y=
100+Math.random()*(window.innerHeight*0.50);

fireworkFlash();

const color=
colors[Math.floor(Math.random()*colors.length)];

for(let i=0;i<45;i++){

createFireworkParticle(
x,
y,
color
);

}

explodeFirework(x,y);

if(Math.random()>.35){

setTimeout(()=>{

heartExplosion(x,y);

},150);

}

},b*220);

}

for(let i=0;i<80;i++){

setTimeout(createConfetti,i*20);

}

} 


/*======================================================
DOUBLE BURST
======================================================*/

function doubleBurst(){

    launchGrandFirework();

    setTimeout(
        launchGrandFirework,
        300
    );

}

/*======================================================
TRIPLE BURST
======================================================*/

function tripleBurst(){

    launchGrandFirework();

    setTimeout(
        launchGrandFirework,
        250
    );

    setTimeout(
        launchGrandFirework,
        520
    );

}

/*======================================================
GOLDEN RAIN
======================================================*/

function goldenRain(){

for(let i=0;i<40;i++){

setTimeout(()=>{

const x=Math.random()*window.innerWidth;

const y=-20;

createFireworkParticle(

x,

y,

"#ffd700"

);

},i*60);

}

}

/*======================================================
CONFETTI CELEBRATION
======================================================*/

function birthdayCelebration(){

doubleBurst();

setTimeout(

tripleBurst,

900

);

setTimeout(

goldenRain,

1800

);

setTimeout(

doubleBurst,

2600

);

}

/*======================================================
ENDING SCREEN GRAND FINALE
======================================================*/

const endingScreen=

document.getElementById("endingScreen");

if(endingScreen){

const observer=

new MutationObserver(()=>{

if(

endingScreen.classList.contains("active")

){

birthdayCelebration();

}

});

observer.observe(

endingScreen,

{

attributes:true,

attributeFilter:["class"]

}

);

}

/*======================================================
MANUAL TEST
======================================================*/

window.startFireworks=

birthdayCelebration;

debug("Grand Finale Ready");
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-B
Part 6/6
Final Celebration Controller
======================================================*/

/*======================================================
FINAL CELEBRATION STATE
======================================================*/

const CELEBRATION={

running:false,

timers:[]

};

/*======================================================
SAFE TIMER
======================================================*/

function addCelebrationTimer(fn,time){

const id=setTimeout(fn,time);

CELEBRATION.timers.push(id);

}

/*======================================================
CLEAR ALL
======================================================*/

function stopCelebration(){

CELEBRATION.running=false;

CELEBRATION.timers.forEach(clearTimeout);

CELEBRATION.timers=[];

document.body.classList.remove("fireworkMode");

}

/*======================================================
HEART RAIN
======================================================*/

function startHeartRain(duration=7000){

const interval=setInterval(()=>{

for(let i=0;i<3;i++){

createHeart();

}

},220);

CELEBRATION.timers.push(interval);

addCelebrationTimer(()=>{

clearInterval(interval);

},duration);

}

/*======================================================
SPARKLE STORM
======================================================*/

function startSparkleStorm(duration=6000){

const interval=setInterval(()=>{

for(let i=0;i<6;i++){

createSparkle();

}

},120);

CELEBRATION.timers.push(interval);

addCelebrationTimer(()=>{

clearInterval(interval);

},duration);

}

/*======================================================
FIREWORK SHOW
======================================================*/

function startFireworkShow(){

if(CELEBRATION.running) return;

CELEBRATION.running=true;

document.body.classList.add("fireworkMode");

for(let i=0;i<12;i++){

addCelebrationTimer(()=>{

launchFirework();

},i*800);

}

addCelebrationTimer(()=>{

tripleBurst();

},1800);

addCelebrationTimer(()=>{

doubleBurst();

},3500);

addCelebrationTimer(()=>{

goldenRain();

},5000);

startHeartRain();

startSparkleStorm();

addCelebrationTimer(()=>{

stopCelebration();

},9000);

}

/*======================================================
ENDING SCREEN AUTO START
======================================================*/

(function(){

const ending=document.getElementById("endingScreen");

if(!ending) return;

const observer=new MutationObserver(()=>{

if(

ending.classList.contains("active")

){

startFireworkShow();

}

});

observer.observe(ending,{

attributes:true,

attributeFilter:["class"]

});

})();

/*======================================================
RESTART RESET
======================================================*/

if(DOM.restartButton){

DOM.restartButton.addEventListener("click",()=>{

stopCelebration();

});

}

/*======================================================
MANUAL DEBUG
======================================================*/

window.finalCelebration=startFireworkShow;

debug("Final Celebration Controller Ready");
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-C
Part 1/4
Stability & Performance Patch
======================================================*/

/*======================================================
INTERVAL MANAGER
======================================================*/

const PERFORMANCE={

intervals:[],

animations:[],

paused:false

};

function safeInterval(callback,time){

const id=setInterval(callback,time);

PERFORMANCE.intervals.push(id);

return id;

}

function clearSafeIntervals(){

PERFORMANCE.intervals.forEach(clearInterval);

PERFORMANCE.intervals=[];

}

/*======================================================
SAFE RAF
======================================================*/

function safeRAF(callback){

const id=requestAnimationFrame(callback);

PERFORMANCE.animations.push(id);

return id;

}

function clearAnimations(){

PERFORMANCE.animations.forEach(cancelAnimationFrame);

PERFORMANCE.animations=[];

}

/*======================================================
PAGE VISIBILITY
======================================================*/

document.addEventListener("visibilitychange",()=>{

if(document.hidden){

PERFORMANCE.paused=true;

if(DOM.music && STATE.musicPlaying){

DOM.music.pause();

}

}else{

PERFORMANCE.paused=false;

if(DOM.music && STATE.musicPlaying){

DOM.music.play().catch(()=>{});

}

}

});

/*======================================================
WINDOW BLUR / FOCUS
======================================================*/

window.addEventListener("blur",()=>{

PERFORMANCE.paused=true;

});

window.addEventListener("focus",()=>{

PERFORMANCE.paused=false;

});

/*======================================================
MEMORY CLEANUP
======================================================*/

function cleanupParticles(){

document

.querySelectorAll(

".heart,.sparkle,.shootingStar,.fireworkParticle,.fireworkHeart"

)

.forEach(el=>{

if(!el.isConnected){

el.remove();

}

});

}

safeInterval(cleanupParticles,5000);

/*======================================================
RESIZE HANDLER
======================================================*/

let resizeTimer;

window.addEventListener("resize",()=>{

clearTimeout(resizeTimer);

resizeTimer=setTimeout(()=>{

window.dispatchEvent(

new Event("optimizedResize")

);

},250);

});

/*======================================================
LOW POWER MODE
======================================================*/

if(

navigator.hardwareConcurrency &&

navigator.hardwareConcurrency<=4

){

CONFIG.DEBUG &&

console.log(

"[K&K] Low Power Device Detected"

);

}

/*======================================================
AUTO CLEANUP BEFORE UNLOAD
======================================================*/

window.addEventListener("beforeunload",()=>{

clearSafeIntervals();

clearAnimations();

});

/*======================================================
PATCH READY
======================================================*/

debug("Module 02-C Part 1 Loaded");
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-C
Part 2/4
Animation Scheduler & Safe Interval Upgrade
======================================================*/

/*======================================================
ANIMATION SCHEDULER
======================================================*/

const SCHEDULER={

heart:null,

petal:null,

sparkle:null,

shooting:null,

cleanup:null

};

/*======================================================
START SCHEDULER
======================================================*/

function startScheduler(){

if(SCHEDULER.heart) return;

/* Hearts */

SCHEDULER.heart=safeInterval(()=>{

if(PERFORMANCE.paused) return;

createHeart();

},CONFIG.HEART_INTERVAL);

/* Petals */

SCHEDULER.petal=safeInterval(()=>{

if(PERFORMANCE.paused) return;

createPetal();

},1800);

/* Sparkles */

SCHEDULER.sparkle=safeInterval(()=>{

if(PERFORMANCE.paused) return;

createSparkle();

},CONFIG.SPARKLE_INTERVAL);

/* Shooting Stars */

SCHEDULER.shooting=safeInterval(()=>{

if(PERFORMANCE.paused) return;

createShootingStar();

},7000);

/* Cleanup */

SCHEDULER.cleanup=safeInterval(()=>{

document.querySelectorAll(

".heart,.sparkle,.shootingStar"

).forEach(el=>{

if(!document.body.contains(el)){

el.remove();

}

});

},6000);

}

/*======================================================
STOP SCHEDULER
======================================================*/

function stopScheduler(){

Object.values(SCHEDULER).forEach(id=>{

if(id){

clearInterval(id);

}

});

SCHEDULER.heart=null;

SCHEDULER.petal=null;

SCHEDULER.sparkle=null;

SCHEDULER.shooting=null;

SCHEDULER.cleanup=null;

}

/*======================================================
PAGE VISIBILITY
======================================================*/

document.addEventListener(

"visibilitychange",

()=>{

if(document.hidden){

stopScheduler();

}else{

startScheduler();

}

});

/*======================================================
WINDOW UNLOAD
======================================================*/

window.addEventListener(

"beforeunload",

()=>{

stopScheduler();

});

/*======================================================
REMOVE OLD INTERVALS
======================================================*/

/*

IMPORTANT

Ab tumhare purane code me jo ye lines hain:

setInterval(createHeart,900);

setInterval(createPetal,1800);

setInterval(createSparkle,300);

setInterval(createShootingStar,7000);

/*======================================================
READY
======================================================*/

debug("Module 02-C Part 2 Loaded");
/*======================================================
K & K Birthday Website V4 Ultimate
Module 02-C
Part 4/4
Foundation Lock & Compatibility Layer
======================================================*/

"use strict";

/*======================================================
ENGINE LOCK
======================================================*/

const ENGINE = Object.freeze({

foundation: true,

version: "4.0.0",

locked: true,

compatibleModules: [

"02-A",

"02-B",

"02-C",

"03-A",

"03-B",

"03-C",

"04",

"05"

]

});

/*======================================================
GLOBAL SAFE EXECUTE
======================================================*/

function safeExecute(callback){

try{

if(typeof callback==="function"){

callback();

}

}catch(error){

console.error(

"[K&K Engine]",

error

);

}

}

/*======================================================
PARTICLE LIMITER
======================================================*/

const LIMITS={

heart:120,

sparkle:180,

shootingStar:10,

firework:300

};

function limitElements(selector,max){

const elements=document.querySelectorAll(selector);

if(elements.length<=max) return;

for(

let i=0;

i<elements.length-max;

i++

){

elements[i].remove();

}

}

/*======================================================
GLOBAL CLEANUP
======================================================*/

function performCleanup(){

limitElements(".heart",LIMITS.heart);

limitElements(".sparkle",LIMITS.sparkle);

limitElements(".shootingStar",LIMITS.shootingStar);

limitElements(".fireworkParticle",LIMITS.firework);

limitElements(".fireworkHeart",LIMITS.firework);

}

/*======================================================
PERFORMANCE MONITOR
======================================================*/

function monitorPerformance(){

if(PERFORMANCE.paused) return;

safeExecute(performCleanup);

}

safeInterval(

monitorPerformance,

4000

);

/*======================================================
ERROR LOGGER
======================================================*/

window.addEventListener(

"error",

(event)=>{

console.error(

"[K&K Runtime]",

event.message

);

}

);

/*======================================================
PROMISE LOGGER
======================================================*/

window.addEventListener(

"unhandledrejection",

(event)=>{

console.warn(

"[K&K Promise]",

event.reason

);

}

);

/*======================================================
MODULE READY EVENT
======================================================*/

document.dispatchEvent(

new CustomEvent(

"KandKFoundationReady",

{

detail:{

version:ENGINE.version

}

}

)

);

/*======================================================
FOUNDATION STATUS
======================================================*/

debug(

"Foundation Locked",

ENGINE.version

);

/*======================================================
START BACKGROUND ENGINES
======================================================*/

safeInterval(createHeart,900);

safeInterval(createSparkle,700);

safeInterval(createShootingStar,4500);


/*======================================================
END OF MODULE 02-C
======================================================*/

/*======================================================
MODULE 03-A
STORY REVEAL ENGINE
======================================================*/

const STORY_ENGINE = {

revealed:new Set(),

observer:null,

init(){

const sections=document.querySelectorAll(

"#journeyScreen .glassCard,"+
"#letterScreen .glassCard,"+
"#reasonsScreen .glassCard,"+
"#promiseScreen .glassCard,"+
"#dreamScreen .glassCard,"+
"#capsuleScreen .glassCard,"+
"#endingScreen .glassCard"

);

this.observer=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

this.reveal(entry.target);

}

});

},

{

threshold:.25

}

);

sections.forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(60px) scale(.96)";

this.observer.observe(section);

});

},

reveal(card){

if(this.revealed.has(card)) return;

this.revealed.add(card);

AnimationEngine.animate({

duration:900,

draw(progress){

card.style.opacity=progress;

card.style.transform=

`translateY(${60-(60*progress)}px)
scale(${0.96+(0.04*progress)})`;

}

});

}

};

/*======================================================
TEXT STAGGER ENGINE
======================================================*/

function revealTexts(container){

if(!container) return;

const elements=container.querySelectorAll(

"h1,h2,h3,p,li,button"

);

elements.forEach((element,index)=>{

element.style.opacity="0";

element.style.transform="translateY(25px)";

setTimeout(()=>{

AnimationEngine.animate({

duration:700,

draw(progress){

element.style.opacity=progress;

element.style.transform=

`translateY(${25-(25*progress)}px)`;

}

});

},index*120);

});

}

/*======================================================
SCREEN PREMIUM EFFECT
======================================================*/

function activateScreenEffects(id){

const screen=document.getElementById(id);

if(!screen) return;

revealTexts(screen);

screen.animate([

{

opacity:.4,

transform:"scale(.97)"

},

{

opacity:1,

transform:"scale(1)"

}

],{

duration:800,

easing:"cubic-bezier(.22,1,.36,1)"

});

}

/*======================================================
OVERRIDE SCREEN CHANGE
======================================================*/

const __oldChangeScreen=changeScreen;

changeScreen=function(nextId){

__oldChangeScreen(nextId);

setTimeout(()=>{

activateScreenEffects(nextId);

},450);

};

/*======================================================
MODULE INITIALIZATION
======================================================*/

document.addEventListener(

"KandKFoundationReady",

()=>{

STORY_ENGINE.init();

}

);

/*======================================================
MODULE 03-B
LETTER + JOURNEY ENGINE
======================================================*/

const JOURNEY_ENGINE={

running:false,

init(){

const journey=document.getElementById("journeyScreen");

const letter=document.getElementById("letterScreen");

const promise=document.getElementById("promiseScreen");

if(journey){

journey.addEventListener("click",()=>{

this.animateJourney();

});

}

if(letter){

letter.addEventListener("click",()=>{

this.animateLetter();

});

}

if(promise){

promise.addEventListener("click",()=>{

this.animatePromise();

});

}

},

animateJourney(){

const text=document.getElementById("journeyText");

if(!text) return;

text.animate([

{

opacity:0,

transform:"translateY(40px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:900,

easing:"cubic-bezier(.22,1,.36,1)"

});

},

animateLetter(){

const container=document.getElementById("letterContainer");

if(!container) return;

const paragraph=container.querySelector("p");

if(!paragraph) return;

if(paragraph.dataset.finished==="true") return;

paragraph.dataset.finished="true";

const text=paragraph.textContent.trim();

paragraph.textContent="";

let index=0;

const timer=setInterval(()=>{

paragraph.textContent+=text.charAt(index);

index++;

if(index>=text.length){

clearInterval(timer);

}

},25);

},

animatePromise(){

const container=document.getElementById("promiseContainer");

if(!container) return;

container.animate([

{

opacity:0,

transform:"translateY(35px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:900,

easing:"ease"

});

const lines=container.querySelectorAll("p");

lines.forEach((line,i)=>{

line.animate([

{

opacity:0,

transform:"translateX(-20px)"

},

{

opacity:1,

transform:"translateX(0)"

}

],{

duration:700,

delay:i*120,

fill:"forwards"

});

});

}

};

/*======================================================
AUTO START
======================================================*/

document.addEventListener(

"KandKFoundationReady",

()=>{

JOURNEY_ENGINE.init();

}
);

debug("Module 03-B Loaded");

/*======================================================
MODULE 03-C
GIFT + CAKE + CELEBRATION ENGINE
======================================================*/

const CELEBRATION_ENGINE={

started:false,

start(){

if(this.started) return;

this.started=true;

this.fireworks();

this.hearts();

this.balloons();

},

fireworks(){

for(let i=0;i<8;i++){

setTimeout(()=>{

if(typeof launchGrandFirework==="function"){

launchGrandFirework();

}

},i*650);

}

},

hearts(){

let total=60;

const timer=safeInterval(()=>{

if(typeof createHeart==="function"){

createHeart();

}

total--;

if(total<=0){

clearInterval(timer);

}

},90);

},

balloons(){

let total=25;

const timer=safeInterval(()=>{

if(typeof createBalloon==="function"){

createBalloon();

}

total--;

if(total<=0){

clearInterval(timer);

}

},250);

}

};

/*======================================================
GIFT ENGINE
======================================================*/

function initializeGiftEngine(){

const gift=document.getElementById("giftBox");

if(!gift) return;

gift.addEventListener("click",()=>{

gift.animate([

{transform:"scale(1) rotate(0deg)"},

{transform:"scale(1.18) rotate(-10deg)"},

{transform:"scale(.92) rotate(8deg)"},

{transform:"scale(1.08)"},

{transform:"scale(1)"}

],{

duration:900,

easing:"cubic-bezier(.22,1,.36,1)"

});

if(typeof heartBurst==="function"){

heartBurst(

window.innerWidth/2,

window.innerHeight/2

);

}

CELEBRATION_ENGINE.start();

});

}

/*======================================================
CAKE ENGINE
======================================================*/

function initializeCakeEngine(){

const cake=document.getElementById("birthdayCake");

if(!cake) return;

cake.addEventListener("click",()=>{

cake.animate([

{transform:"scale(1)"},

{transform:"scale(1.10)"},

{transform:"scale(.96)"},

{transform:"scale(1.05)"},

{transform:"scale(1)"}

],{

duration:850,

easing:"ease"

});

CELEBRATION_ENGINE.start();

});

}

/*======================================================
ENDING ENGINE
======================================================*/

function initializeEndingEngine(){

const ending=document.getElementById("endingScreen");

if(!ending) return;

ending.addEventListener("mouseenter",()=>{

CELEBRATION_ENGINE.start();

});

}

/*======================================================
MODULE INIT
======================================================*/

document.addEventListener(

"KandKFoundationReady",

()=>{

initializeGiftEngine();

initializeCakeEngine();

initializeEndingEngine();

}

);

debug("Module 03-C Loaded");

/*======================================================
MODULE 03-D
FINAL EXPERIENCE ENGINE
======================================================*/

/*======================================================
ENDING CINEMATIC
======================================================*/

const FINAL_ENGINE={

played:false,

start(){

if(this.played) return;

this.played=true;

this.glow();

this.fireworks();

this.hearts();

this.music();

},

glow(){

document.body.animate([

{

filter:"brightness(1)"

},

{

filter:"brightness(1.08)"

},

{

filter:"brightness(1)"

}

],{

duration:5000,

iterations:1

});

},

fireworks(){

for(let i=0;i<8;i++){

setTimeout(()=>{

if(typeof launchGrandFirework==="function"){

launchGrandFirework();

}

},i*500);

}

},

hearts(){

let total=150;

const timer=safeInterval(()=>{

if(typeof createHeart==="function"){

createHeart();

}

total--;

if(total<=0){

clearInterval(timer);

}

},60);

},

music(){

if(!DOM.music) return;

DOM.music.volume=.35;

const fade=safeInterval(()=>{

if(DOM.music.volume>=1){

clearInterval(fade);

return;

}

DOM.music.volume+=0.03;

},180);

}

};

/*======================================================
ENDING AUTO START
======================================================*/

(function(){

const observer=safeInterval(()=>{

if(STATE.currentScreen==="endingScreen"){

clearInterval(observer);

FINAL_ENGINE.start();

}

},400);

})();

/*======================================================
RESTART ENGINE
======================================================*/

(function(){

const restart=document.getElementById("restartJourney");

if(!restart) return;

restart.addEventListener("click",()=>{

restart.disabled=true;

document.body.animate([

{

opacity:1,

transform:"scale(1)"

},

{

opacity:0,

transform:"scale(1.05)"

}

],{

duration:900,

fill:"forwards"

});

setTimeout(()=>{

location.reload();

},950);

});

})();

/*======================================================
ENDING HEART PULSE
======================================================*/

(function(){

const ending=document.querySelector(".endingCard");

if(!ending) return;

safeInterval(()=>{

ending.animate([

{

transform:"scale(1)"

},

{

transform:"scale(1.02)"

},

{

transform:"scale(1)"

}

],{

duration:2500,

easing:"ease"

});

},2600);

})();

/*======================================================
MODULE READY
======================================================*/

debug("Module 03-D Loaded");

/*======================================================
PREMIUM LETTER ENVELOPE
======================================================*/

(function(){

const envelope=document.getElementById("letterEnvelope");

const button=document.getElementById("openLetterButton");

if(!envelope || !button) return;

let opened=false;

button.addEventListener("click",()=>{

if(opened) return;

opened=true;

button.disabled=true;

button.style.display="none";

envelope.classList.add("open");

/* Little celebration */

for(let i=0;i<25;i++){

setTimeout(()=>{

createHeart();

},i*80);

}

for(let i=0;i<18;i++){

setTimeout(()=>{

createSparkle();

},i*100);

}

/* Start typewriter after letter opens */

setTimeout(()=>{

const letter=document.querySelector("#letterContainer p");

if(letter){

typeWriter(letter);

}

},1200);

});

})();

/*=========================
PREMIUM GIFT
=========================*/

(function(){

const gift=document.getElementById("giftBox");

const button=document.getElementById("openGiftButton");

if(!gift||!button) return;

let opened=false;

button.addEventListener("click",()=>{

if(opened) return;

opened=true;

button.style.display="none";

gift.classList.add("open");

navigator.vibrate?.([120,60,120]);

for(let i=0;i<40;i++){

setTimeout(createHeart,i*35);

}

for(let i=0;i<30;i++){

setTimeout(createSparkle,i*45);

}

for(let i=0;i<25;i++){

setTimeout(createConfetti,i*30);

}

});

})();

/*======================================================
PREMIUM CAKE
======================================================*/

(function(){

const button=document.getElementById("blowCandleButton");

const flame=document.querySelector(".candleFlame");

const wish=document.getElementById("wishGranted");

const cake=document.getElementById("birthdayCake");

if(!button||!flame||!wish||!cake) return;

let blown=false;

button.addEventListener("click",()=>{

if(blown) return;

blown=true;

button.style.display="none";

flame.classList.add("off");

wish.classList.add("show");

cake.animate([

{transform:"scale(1)"},

{transform:"scale(1.05)"},

{transform:"scale(1)"}

],{

duration:800

});

navigator.vibrate?.([150,60,150]);

for(let i=0;i<60;i++){

setTimeout(createHeart,i*25);

}

for(let i=0;i<40;i++){

setTimeout(createSparkle,i*30);

}

for(let i=0;i<40;i++){

setTimeout(createConfetti,i*22);

}

if(typeof launchGrandFirework==="function"){

setTimeout(()=>{

launchGrandFirework();

},500);

}

});

})();

/*======================================================
MODULE 04
ULTRA SMOOTH ANIMATION ENGINE
======================================================*/

const PERFORMANCE_ENGINE={

reducedMotion:false,

particleLimit:80,

activeParticles:0,

fps:60

};

function smoothAnimate(element,keyframes,options={}){

if(!element) return;

return element.animate(

keyframes,

{

duration:options.duration||800,

easing:"cubic-bezier(.22,1,.36,1)",

fill:"forwards"

}

);

}

/*======================================================
HEART OPTIMIZATION
======================================================*/

const __oldCreateHeart=createHeart;

createHeart=function(){

if(PERFORMANCE_ENGINE.activeParticles>

PERFORMANCE_ENGINE.particleLimit){

return;

}

PERFORMANCE_ENGINE.activeParticles++;

__oldCreateHeart();

setTimeout(()=>{

PERFORMANCE_ENGINE.activeParticles--;

},12000);

};

/*======================================================
SPARKLE OPTIMIZATION
======================================================*/

const __oldSparkle=createSparkle;

createSparkle=function(){

if(document.hidden) return;

__oldSparkle();

};

/*======================================================
SMOOTH BUTTON CLICK
======================================================*/

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",()=>{

smoothAnimate(button,[

{

transform:"scale(1)"

},

{

transform:"scale(.94)"

},

{

transform:"scale(1.03)"

},

{

transform:"scale(1)"

}

],{

duration:320

});

});

});

/*======================================================
GLASS CARD FLOAT
======================================================*/

document.querySelectorAll(".glassCard").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x/rect.width)-0.5)*8;

const rotateX=((y/rect.height)-0.5)*-8;

card.style.transform=

`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-6px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="";

});

});

/*======================================================
LOW MEMORY CLEANUP
======================================================*/

setInterval(()=>{

document.querySelectorAll(

".heart,.sparkle,.confetti,.shootingStar"

).forEach(el=>{

if(!el.isConnected){

el.remove();

}

});

},5000);

/*======================================================
MODULE READY
======================================================*/

debug("Module 04 Loaded");

/*======================================================
MODULE 05
GRAND FINALE
======================================================*/

(function(){

const ending=document.getElementById("endingScreen");

if(!ending) return;

let finalePlayed=false;

function startGrandFinale(){

if(finalePlayed) return;

finalePlayed=true;

/* Aurora Boost */

document.body.classList.add("grandFinale");

/* Heart Rain */

for(let i=0;i<180;i++){

setTimeout(()=>{

createHeart();

},i*40);

}

/* Sparkles */

for(let i=0;i<120;i++){

setTimeout(()=>{

createSparkle();

},i*35);

}

/* Confetti */

for(let i=0;i<100;i++){

setTimeout(()=>{

createConfetti();

},i*28);

}

/* Balloons */

if(typeof createBalloon==="function"){

for(let i=0;i<20;i++){

setTimeout(createBalloon,i*250);

}

}

/* Fireworks */

if(typeof launchGrandFirework==="function"){

for(let i=0;i<10;i++){

setTimeout(()=>{

launchGrandFirework();

},i*900);

}

}

/* Ending Card Animation */

const card=ending.querySelector(".glassCard");

if(card){

card.animate([

{

opacity:0,

transform:"translateY(60px) scale(.9)"

},

{

opacity:1,

transform:"translateY(0) scale(1.03)"

},

{

opacity:1,

transform:"translateY(0) scale(1)"

}

],{

duration:2000,

easing:"cubic-bezier(.22,1,.36,1)",

fill:"forwards"

});

}

}

/* Detect Ending Screen */

const oldChange=changeScreen;

changeScreen=function(next){

oldChange(next);

if(next==="endingScreen"){

setTimeout(startGrandFinale,1200);

}

};

})();

/*======================================================
CINEMATIC INTRO
======================================================*/

(function(){

const intro=document.getElementById("cinematicIntro");

if(!intro) return;

const oldReveal=revealApplication;

revealApplication=function(){

intro.classList.add("show");

setTimeout(()=>{

intro.classList.remove("show");

oldReveal();

},2200);

};

})();

