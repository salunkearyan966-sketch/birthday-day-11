const fortunes = [
  "🌸 Fortune: Today, one tiny smile is reserved only for Shree.",
  "❤️ Fortune: Your Eyes are soo pretty.",
  "✨ Fortune: Your birthday month is slowly becoming more magical.",
  "🎁 Fortune: A sweet surprise is waiting somewhere in this countdown.",
  "🌙 Fortune: Tonight, may your heart feel peaceful and light.",
  "💌 Fortune: You are more special than you sometimes realize.",
  "😊 Fortune: Your smile has the power to make ordinary moments beautiful.",
  "💖 Fortune: You deserve soft days, happy moments, and endless care."
];

let spinning = false;
let rotation = 0;

function spinWheel(){
  if(spinning) return;

  spinning = true;

  const wheel = document.getElementById("wheel");
  const resultBox = document.getElementById("resultBox");

  const index = Math.floor(Math.random() * fortunes.length);
  const extraSpin = 360 * 5;
  const segment = 360 / fortunes.length;
  const target = index * segment + segment / 2;

  rotation += extraSpin + (360 - target);

  wheel.style.transform = `rotate(${rotation}deg)`;
  resultBox.innerHTML = "Spinning... ✨";

  setTimeout(()=>{
    resultBox.innerHTML = fortunes[index];
    spinning = false;

    for(let i=0;i<12;i++){
      createFloat();
    }
  },4200);
}

function createFloat(){
  const item = document.createElement("div");
  item.className = "float";

  const symbols = ["❤️","🌸","✨","🎰","💖"];
  item.innerHTML = symbols[Math.floor(Math.random()*symbols.length)];

  item.style.left = Math.random()*100 + "vw";
  item.style.animationDuration = (Math.random()*3 + 4) + "s";

  document.body.appendChild(item);

  setTimeout(()=>{
    item.remove();
  },7000);
}