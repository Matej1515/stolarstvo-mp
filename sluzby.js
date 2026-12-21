// zväčšenie fotiek na podstránkach služieb
const A=[...document.querySelectorAll('.g a')],D=document.createElement('dialog');let i=0,x0=null;
D.setAttribute('aria-label','Zväčšená fotka');
D.innerHTML='<button class="x" aria-label="Zavrieť">×</button><button class="prev" aria-label="Predchádzajúca fotka">‹</button><img alt=""><p></p><button class="next" aria-label="Ďalšia fotka">›</button>';
document.body.append(D);
const ukaz=n=>{i=(n+A.length)%A.length;const im=A[i].querySelector('img');D.querySelector('img').src=A[i].href;D.querySelector('img').alt=im.alt;D.querySelector('p').textContent=im.alt+' ('+(i+1)+' / '+A.length+')';if(!D.open)D.showModal()};
A.forEach((a,n)=>a.addEventListener('click',e=>{e.preventDefault();ukaz(n)}));
D.querySelector('.x').onclick=()=>D.close();D.querySelector('.prev').onclick=()=>ukaz(i-1);D.querySelector('.next').onclick=()=>ukaz(i+1);
D.addEventListener('click',e=>{if(e.target===D)D.close()});
D.addEventListener('keydown',e=>{if(e.key==='ArrowRight')ukaz(i+1);if(e.key==='ArrowLeft')ukaz(i-1)});
D.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
D.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)ukaz(i+(d<0?1:-1))});
