const ru=document.documentElement.lang==='ru';
document.querySelector('.menu').addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
const track=document.querySelector('.track');
if(track){
  const slides=[...track.children],dots=document.querySelector('.dots');let i=0,timer;
  const show=n=>{i=(n+slides.length)%slides.length;track.style.transform=`translateX(-${i*100}%)`;slides.forEach((s,k)=>s.inert=k!==i);[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));};
  const go=n=>{show(n);clearInterval(timer);timer=setInterval(()=>show(i+1),5000);};
  slides.forEach((_,k)=>{const d=document.createElement('button');d.setAttribute('aria-label',k+1);d.onclick=()=>go(k);dots.appendChild(d);});
  document.querySelector('.prev').onclick=()=>go(i-1);document.querySelector('.next').onclick=()=>go(i+1);
  let x=0;track.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
  track.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(d<0?i+1:i-1);});
  go(0);
}
const money=n=>new Intl.NumberFormat('ru-RU').format(Math.round(n))+(ru?' сум':' so‘m');
const calc=(id,fn)=>{
  const box=document.getElementById(id);if(!box)return;
  const run=()=>{const v=Number(box.querySelector('[name=sum]').value),m=box.querySelector('[name=mode]');
    box.querySelector('output').textContent=v>0?fn(v,m&&m.value):(ru?'Введите сумму':'Summani kiriting');};
  box.addEventListener('input',run);run();
};
calc('qqs',(v,m)=>{const tax=m==='add'?v*0.12:v*12/112,total=m==='add'?v+tax:v,base=total-tax;
  return `${ru?'Без НДС':'QQSsiz'}: ${money(base)}\n${ru?'НДС':'QQS'}: ${money(tax)}\n${ru?'Итого':'Jami'}: ${money(total)}`;});
calc('aylanma',(v,m)=>{
  if(m==='ytt'&&v>1e9)return ru?'Для ИП с оборотом выше 1 млрд порядок другой. Напишите нам.':'1 mlrd so‘mdan yuqori aylanmada YaTT uchun tartib boshqa. Bizga yozing.';
  if(v>5.28e9)return ru?'Выше порога НДС (около 5,28 млрд). Нужен отдельный расчёт.':'QQS chegarasidan (taxminan 5,28 mlrd) yuqori. Alohida hisob kerak.';
  return `${ru?'Налог за год':'Yillik soliq'}: ${money(v*(m==='ytt'?0.01:0.04))}`;});
calc('maosh',v=>`${ru?'НДФЛ 12%':'Daromad solig‘i 12%'}: ${money(v*0.12)}\n${ru?'На руки':'Qo‘lga tegadi'}: ${money(v*0.88)}\n${ru?'Соцналог работодателя 12%':'Ish beruvchi ijtimoiy solig‘i 12%'}: ${money(v*0.12)}`);
const form=document.querySelector('#ariza');
if(form){
  const x=new URLSearchParams(location.search).get('xizmat');if(x)form.xizmat.value=x;
  form.addEventListener('submit',e=>{e.preventDefault();
    const L=ru?['Здравствуйте!','Имя','Телефон','Услуга','Сообщение']:['Assalomu alaykum!','Ism','Telefon','Xizmat','Xabar'];
    const text=`${L[0]}\n${L[1]}: ${form.ism.value}\n${L[2]}: ${form.tel.value}\n${L[3]}: ${form.xizmat.value}\n${L[4]}: ${form.xabar.value}`;
    location.href='https://t.me/Ikrom_Kamal?text='+encodeURIComponent(text);});
}
