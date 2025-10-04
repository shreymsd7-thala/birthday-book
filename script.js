
let popSound = document.getElementById("popSound");
let fireworkSound = document.getElementById("fireworkSound");
let confettiSound = document.getElementById("confettiSound");
let birthdaySong = document.getElementById("birthdaySong");

function startCountdown() {
  [popSound, fireworkSound, confettiSound, birthdaySong].forEach(unlockSound);

  let name = document.getElementById("name").value;
  let age = parseInt(document.getElementById("age").value);
  let countdownArea = document.getElementById("countdownArea");
  let message = document.getElementById("message");
  let giftArea = document.getElementById("giftArea");
  message.innerHTML = "";
  giftArea.style.display = "none";

  if (!name || !age || age < 0) { alert("Please enter valid details!"); return; }

  let counter = age;

  function nextStep() {
    if(counter < 0){
      popSound.play();
      countdownArea.innerHTML = "";
      message.innerHTML = `🎂✨ Happy Birthday <b>${name}</b>! ✨🎂<br>Wishing you endless joy, health & success 🎉`;
      giftArea.style.display = "block";
      launchFireworks();
      dropConfetti();

      // Play your song
      birthdaySong.currentTime = 0;
      birthdaySong.volume = 0.5;
      birthdaySong.play();

      return;
    }

    countdownArea.innerHTML = `<div class="countdown">${counter}</div>`;
    speakNumber(counter).then(() => {
      counter--;
      setTimeout(nextStep, 800); // countdown speed
    });
  }

  nextStep();
}

function speakNumber(num) {
  return new Promise(resolve => {
    if ('speechSynthesis' in window) {
      let utterance = new SpeechSynthesisUtterance(num.toString());
      let voices = speechSynthesis.getVoices();
      if (voices.length > 0) {
        let cv = voices.find(v => v.name.includes("Female") || v.name.includes("Child"));
        utterance.voice = cv || voices[0];
      }
      utterance.pitch = 1.4;
      utterance.rate = 1.2;
      utterance.onend = resolve;
      speechSynthesis.speak(utterance);
    } else { resolve(); }
  });
}

function launchFireworks(){
  for(let i=0;i<8;i++){
    setTimeout(()=>{
      fireworkSound.currentTime=0; fireworkSound.volume=0.7; fireworkSound.play();
    }, i*500);
  }
}

function dropConfetti(){
  confettiSound.currentTime=0; confettiSound.volume=0.5; confettiSound.play();
}

function showGift(){
  let giftAnswer=document.getElementById("giftAnswer").value;
  let message=document.getElementById("message");
  if(giftAnswer.trim()!==""){
    message.innerHTML+=`<br><br>🎁 Here's your gift request: <b>${giftAnswer}</b>. I'll make it special for you! 💝`;
  } else {
    message.innerHTML+=`<br><br>🎁 A surprise gift is on the way! 💝`;
  }
}

function unlockSound(audio){
  audio.play().then(()=>{ audio.pause(); audio.currentTime=0; }).catch(()=>{});
}
// Preload voices