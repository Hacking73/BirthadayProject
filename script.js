// Birthday surprise website — edit these settings for your own celebration.
const CONFIG = {
  birthdayName: "Santosh",
  passcode: "2026", // Change this to the 4-digit code you want.
  countdownSeconds: 0
};

const pages = [...document.querySelectorAll(".page")];
let currentPage = 0;
let enteredCode = "";
let popped = 0;
let soundOn = false;
let audioContext = null;

function showPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, i) => page.classList.toggle("active", i === currentPage));
  document.getElementById("progress").style.width = `${((currentPage + 1) / pages.length) * 48}px`;
  document.getElementById("playToggle").textContent = currentPage === pages.length - 1 ? "↻" : "▶";
}
function nextPage() { if (currentPage < pages.length - 1) showPage(currentPage + 1); }
document.querySelectorAll("[data-next]").forEach(button => button.addEventListener("click", nextPage));
document.getElementById("playToggle").addEventListener("click", () => {
  if (currentPage === pages.length - 1) showPage(0); else nextPage();
});
document.getElementById("restartButton").addEventListener("click", () => showPage(0));

// Generate a decorative QR-like pattern locally. It is artwork, not a scannable link.
(function drawPattern(){
  const canvas = document.getElementById("qrCanvas"), ctx = canvas.getContext("2d");
  const n = 29, cell = canvas.width / n;
  ctx.fillStyle = "#fff"; ctx.fillRect(0,0,canvas.width,canvas.height);
  let seed = 81723;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for(let y=0;y<n;y++) for(let x=0;x<n;x++) {
    const inFinder = (x<8&&y<8)||(x>n-9&&y<8)||(x<8&&y>n-9);
    if(inFinder){
      const ox=x<8?0:x>n-9?n-8:0, oy=y<8?0:y>n-9?n-8:0;
      const dx=x-ox,dy=y-oy;
      if(dx===0||dx===6||dy===0||dy===6||(dx>=2&&dx<=4&&dy>=2&&dy<=4)){ctx.fillStyle="#fff";ctx.fillRect(x*cell,y*cell,cell,cell)}
    } else if(rand()>.48){ctx.fillStyle="#fff";ctx.fillRect(x*cell,y*cell,cell,cell)}
  }
  ctx.fillStyle="#fff";
  [[0,0],[n-7,0],[0,n-7]].forEach(([x,y])=>{ctx.fillRect(x*cell,y*cell,7*cell,7*cell);ctx.clearRect((x+1)*cell,(y+1)*cell,5*cell,5*cell);ctx.fillRect((x+2)*cell,(y+2)*cell,3*cell,3*cell)});
})();

// Passcode keypad
const dots = [...document.querySelectorAll("#passDots i")];
function updateDots(){dots.forEach((dot,i)=>dot.classList.toggle("filled",i<enteredCode.length))}
document.getElementById("keypad").addEventListener("click", e => {
  const btn=e.target.closest("button"); if(!btn)return;
  if(btn.hasAttribute("data-clear")) enteredCode=enteredCode.slice(0,-1);
  else if(enteredCode.length<4) enteredCode+=btn.textContent.trim();
  updateDots();
  if(enteredCode.length===4){
    if(enteredCode===CONFIG.passcode){document.getElementById("passError").textContent="";setTimeout(()=>showPage(2),250)}
    else {document.getElementById("passError").textContent="Incorrect passcode. Try again.";setTimeout(()=>{enteredCode="";updateDots()},700)}
  }
});

// Balloon interaction
document.querySelectorAll(".balloon").forEach(balloon=>balloon.addEventListener("click",()=>{
  if(balloon.classList.contains("popped"))return;
  balloon.classList.add("popped"); popped++;
  document.getElementById("balloonCount").textContent=`${popped} / 4 popped`;
  if(popped===4)document.getElementById("balloonNext").classList.remove("hidden");
}));

// Candle interaction
document.getElementById("candleButton").addEventListener("click",()=>{
  document.getElementById("flame").classList.add("out");
  document.getElementById("candleHint").textContent="Wish made! ✨";
  document.getElementById("candleNext").classList.remove("hidden");
});

// Envelope interaction
document.getElementById("envelopeButton").addEventListener("click",()=>{
  document.getElementById("envelopeButton").classList.add("open");
  document.getElementById("letterNext").classList.remove("hidden");
});

// Gift interaction
document.getElementById("giftButton").addEventListener("click",()=>{
  document.getElementById("giftButton").classList.add("opened");
  document.getElementById("giftHint").classList.remove("hidden");
  document.getElementById("giftNext").classList.remove("hidden");
});

// Fullscreen and optional sound effects
document.getElementById("fullscreenToggle").addEventListener("click",async()=>{
  try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch(err){console.info("Fullscreen is not available in this browser.",err)}
});
document.getElementById("soundToggle").addEventListener("click",()=>{
  soundOn=!soundOn;
  document.getElementById("soundToggle").textContent=soundOn?"♫":"♪";
  if(soundOn)playTone(660,.12);
});
function playTone(freq,duration){
  if(!soundOn)return;
  try{
    audioContext=audioContext||new(window.AudioContext||window.webkitAudioContext)();
    const osc=audioContext.createOscillator(),gain=audioContext.createGain();
    osc.frequency.value=freq;osc.type="sine";gain.gain.setValueAtTime(.05,audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+duration);
    osc.connect(gain);gain.connect(audioContext.destination);osc.start();osc.stop(audioContext.currentTime+duration);
  }catch(e){/* sound is optional */}
}
document.querySelectorAll(".balloon").forEach((b,i)=>b.addEventListener("click",()=>playTone(440+i*70,.09)));
showPage(0);
