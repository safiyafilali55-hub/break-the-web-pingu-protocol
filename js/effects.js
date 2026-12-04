export class Effects {
  constructor(game) { this.game = game; this.particles = document.querySelector('#particles'); this.floaters = document.querySelector('#floaters'); }
  burst(x, y, color = '#39e6ff', count = 9) {
    const box = this.game.arena.getBoundingClientRect();
    for (let i=0;i<count;i++) { const p=document.createElement('i'); p.className='particle'; p.style.left=`${x-box.left}px`; p.style.top=`${y-box.top}px`; p.style.setProperty('--particle',color); p.style.setProperty('--dx',`${(Math.random()-.5)*90}px`); p.style.setProperty('--dy',`${(Math.random()-.5)*80}px`); this.particles.append(p); p.addEventListener('animationend',()=>p.remove(),{once:true}); }
  }
  score(x,y,text,color='#39e6ff') { const box=this.game.arena.getBoundingClientRect(), f=document.createElement('span'); f.className='floater'; f.textContent=text; f.style.left=`${x-box.left}px`; f.style.top=`${y-box.top}px`; f.style.color=color; this.floaters.append(f); f.addEventListener('animationend',()=>f.remove(),{once:true}); }
  shake() { this.game.arena.classList.remove('shake'); void this.game.arena.offsetWidth; this.game.arena.classList.add('shake'); }
  glitch(ms=1400) { this.game.arena.classList.add('hack'); setTimeout(()=>this.game.arena.classList.remove('hack'),ms); }
  notify(text) { const toast=document.querySelector('#toast'); toast.textContent=text; toast.classList.add('show'); clearTimeout(this.toastTimer); this.toastTimer=setTimeout(()=>toast.classList.remove('show'),1800); }
}
