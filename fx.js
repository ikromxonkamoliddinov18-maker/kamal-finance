(function(){
var STATS_URL='var STATS_URL='https://script.google.com/macros/s/AKfycbyt2U-xEf4LOzywHMRkbszbBjfZUAlsXcpyyPq73iJgCT5YM9LbnNU6V_CvoWsHsjYJ/exec';'; // Apps Script havolasini shu qo'shtirnoq ichiga qo'ying
var d=document,ru=d.documentElement.lang==='ru',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function add(tag,cls,text){var e=d.createElement(tag);e.className=cls;e.textContent=text||'';d.body.appendChild(e);return e}
var tg=add('a','tg','✈ Telegram');tg.href='https://t.me/Ikrom_Kamal';tg.target='_blank';tg.rel='noopener';
var now=new Date(),m=now.getMonth();
if(m===11||(m===0&&now.getDate()<=15)){var h=d.querySelector('header');if(h)h.insertAdjacentHTML('afterend','<div class="ny">✦ '+(ru?'С наступающим Новым годом!':'Yangi yilingiz muborak bo‘lsin!')+' ✦</div>')}
addEventListener('scroll',function(){d.body.classList.toggle('down',scrollY>60)},{passive:true});
if(STATS_URL){try{if(!sessionStorage.kf){sessionStorage.kf=1;fetch(STATS_URL,{mode:'no-cors'})}}catch(e){}}
if(calm)return;
if('IntersectionObserver'in window){
var io=new IntersectionObserver(function(l){l.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);x.target.classList.add('in');
var em=x.target.querySelector('.price em');if(!em)return;var n=em.nextSibling,end=+n.textContent.replace(/\D/g,''),t0;
requestAnimationFrame(function step(t){t0=t0||t;var p=Math.min((t-t0)/900,1);n.textContent=Math.round(end*p/1000*(1)).toLocaleString('ru-RU')+(end>=1000?' 000':'');if(p<1)requestAnimationFrame(step)})})},{threshold:.1});
d.querySelectorAll('.box,.card,details,.stats>div').forEach(function(e){e.classList.add('rv');io.observe(e)})}
var c=add('canvas','snow'),g=c.getContext('2d'),W,H,f=[];
function size(){var r=devicePixelRatio||1;W=innerWidth;H=innerHeight;c.width=W*r;c.height=H*r;g.setTransform(r,0,0,r,0,0)}
size();addEventListener('resize',size);
for(var i=0,N=W<700?30:70;i<N;i++)f.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.2,v:.25+Math.random()*.6,a:Math.random()*6});
(function draw(){g.clearRect(0,0,W,H);g.fillStyle='rgba(150,175,210,.6)';f.forEach(function(s){s.y+=s.v;s.a+=.01;s.x+=Math.sin(s.a)*.3;if(s.y>H+4){s.y=-4;s.x=Math.random()*W}g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill()});requestAnimationFrame(draw)})();
})();
