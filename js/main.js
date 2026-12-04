import { AudioFX } from './audio.js';
import { Game } from './game.js';
import { UI } from './ui.js';

const ui=new UI(), audio=new AudioFX(), game=new Game(audio,ui);
document.querySelector('#start-button').addEventListener('click',()=>{ui.show('how');});
document.querySelector('#how-button').addEventListener('click',()=>ui.show('how'));
document.querySelector('#briefing-start').addEventListener('click',()=>game.start());
document.querySelector('#overlay-action').addEventListener('click',()=>game.launch());
document.querySelector('#pause-button').addEventListener('click',()=>game.pause());
document.querySelector('#resume-button').addEventListener('click',()=>game.resume());
document.querySelector('#restart-button').addEventListener('click',()=>game.start());
document.querySelector('#replay-button').addEventListener('click',()=>game.start());
document.querySelector('#sound-toggle').addEventListener('click',e=>{audio.setEnabled(!audio.enabled);e.currentTarget.innerHTML=`♫ <span>SON ${audio.enabled?'ON':'OFF'}</span>`;});
document.querySelector('#game-overlay').addEventListener('pointerdown',e=>{if(e.target.id==='game-overlay')game.launch();});
// Keep a single game instance and its listeners; restarting resets its state rather than rebuilding the loop.
window.addEventListener('pagehide',()=>game.dispose(),{once:true});
