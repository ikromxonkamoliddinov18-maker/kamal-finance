const menu=document.querySelector('.menu');
menu.addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));

const track=document.querySelector('.track');
if(track){
  const slides=[...track.children], dots=document.querySelector('.dots');
  let i=0, timer;
  const show=n=>{
    i=(n+slides.length)%slides.length;
    track.style.transform=`translateX(-${i*100}%)`;
    slides.forEach((s,k)=>s.inert=k!==i);
    [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));
  };
  const go=n=>{show(n);clearInterval(timer);timer=setInterval(()=>show(i+1),5000);};
  slides.forEach((_,k)=>{
    const d=document.createElement('button');
    d.setAttribute('aria-label',(k+1)+'-slayd');
    d.onclick=()=>go(k);
    dots.appendChild(d);
  });
  document.querySelector('.prev').onclick=()=>go(i-1);
  document.querySelector('.next').onclick=()=>go(i+1);
  let x=0;
  track.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
  track.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(d<0?i+1:i-1);});
  go(0);
}

const form=document.querySelector('#ariza');
if(form){
  const x=new URLSearchParams(location.search).get('xizmat');
  if(x) form.xizmat.value=x;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const text=`Assalomu alaykum!\nIsm: ${form.ism.value}\nTelefon: ${form.tel.value}\nXizmat: ${form.xizmat.value}\nXabar: ${form.xabar.value}`;
    location.href='https://t.me/Ikrom_Kamal?text='+encodeURIComponent(text);
  });
}
