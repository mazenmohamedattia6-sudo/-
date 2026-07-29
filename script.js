// Ambient floating motes
const sky = document.getElementById('sky');
const moteCount = 22;
for(let i=0;i<moteCount;i++){
  const m = document.createElement('div');
  m.className = 'mote';
  const size = 4 + Math.random()*10;
  m.style.width = size+'px';
  m.style.height = size+'px';
  m.style.left = Math.random()*100+'vw';
  m.style.bottom = -(Math.random()*20)+'px';
  m.style.animationDuration = (14 + Math.random()*14)+'s';
  m.style.animationDelay = (Math.random()*14)+'s';
  sky.appendChild(m);
}

// Countdown logic: birthday is July 21. Birth year 2007 (only used to show the age she's turning).
const birthMonth = 6; // 0-indexed => July
const birthDay = 21;
const birthYear = 2007;

function getNextBirthday(){
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, birthMonth, birthDay, 0, 0, 0);
  if(target < now){
    target = new Date(year+1, birthMonth, birthDay, 0, 0, 0);
  }
  return target;
}

function updateCountdown(){
  const now = new Date();
  const target = getNextBirthday();
  const diff = target - now;

  const isToday = (now.getDate()===birthDay && now.getMonth()===birthMonth);

  if(isToday){
    document.getElementById('days').textContent = '🎉';
    document.getElementById('hours').textContent = '🎂';
    document.getElementById('minutes').textContent = '✨';
    document.getElementById('seconds').textContent = '💕';
    document.getElementById('message').textContent = 'كل سنة وانتِ طيبة يا ملك... النهاردة يومك يا حبيبتي!';
    return;
  }

  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff / (1000*60*60)) % 24);
  const minutes = Math.floor((diff / (1000*60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2,'0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2,'0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2,'0');

  const turningAge = target.getFullYear() - birthYear;
  document.getElementById('signature').textContent = `هتكمل ${turningAge} سنة يا ملك، وكل سنة بتزيدك جمال ✦`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
