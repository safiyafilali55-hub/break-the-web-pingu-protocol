const $=s=>document.querySelector(s);
export class UI {
  constructor({onScreenChange=()=>{}}={}){this.dialog=null;this.gameActive=false;this.currentScreen='home';this.onScreenChange=onScreenChange;}
  show(id){this.currentScreen=id;this.onScreenChange(id);window.scrollTo({top:0,behavior:'smooth'});}
  showGame(){this.show('game');this.gameActive=true;}
  gameVisible(){return this.gameActive&&this.currentScreen==='game';}
  overlay(kicker,title,text,action){$('#overlay-kicker').textContent=kicker;$('#overlay-title').innerHTML=title;$('#overlay-text').textContent=text;$('#overlay-action').innerHTML=`${action} <span>→</span>`;$('#game-overlay').classList.remove('hidden');}
  hideOverlay(){$('#game-overlay').classList.add('hidden');}
  score(n){$('#score').textContent=String(n).padStart(6,'0');}
  level(n){$('#level').innerHTML=`${String(n).padStart(2,'0')} <em>/ 03</em>`;}
  lives(n){$('#lives').textContent=n>0?Array(n).fill('◆').join(' '):'—';$('#lives').setAttribute('aria-label',`${n} vies restantes`);}
  combo(n){$('#combo').textContent=`×${n}`;}
  objective(text){$('#objective').textContent=text;}
  pauseDialog(open){const dialog=this.dialog|| (this.dialog=$('#pause-dialog'));if(open&&!dialog.open)dialog.showModal();else if(!open&&dialog.open)dialog.close();}
  pauseDialogOpen(){return (this.dialog|| (this.dialog=$('#pause-dialog'))).open;}
  end(win,stats){this.gameActive=false;this.show('end');$('#end-label').textContent=win?'MISSION ACCOMPLIE':'SIGNAL PERDU';$('#end-title').innerHTML=win?'LE WEB<br><span>RESPIRE.</span>':'PINGU<br><span>REBOOT ?</span>';$('#end-copy').textContent=win?'Le Big Bug a été neutralisé. Beau travail, agent.':"Le virus a gagné cette manche. Le réseau garde ta trace.";$('#final-score').textContent=String(stats.score).padStart(6,'0');$('#final-bricks').textContent=String(stats.destroyed).padStart(2,'0');$('#final-combo').textContent=`×${stats.combo}`;}
}
