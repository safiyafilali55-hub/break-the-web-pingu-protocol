import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AudioFX } from '../js/audio.js';
import { Game } from '../js/game.js';
import { UI } from '../js/ui.js';
import '../css/style.css';
import '../css/game.css';
import '../css/professional.css';

function PinguAgent() {
  return <div className="pingu-hero" aria-hidden="true"><span className="pingu-halo"/><span className="pingu-body"><i className="wing wing-left"/><i className="wing wing-right"/><i className="belly"/><i className="eye eye-left"/><i className="eye eye-right"/><i className="beak"/><i className="foot foot-left"/><i className="foot foot-right"/><b className="visor">PINGU.exe</b></span></div>;
}

function Intro({ active, onBegin, onHow }) {
  return <section className={`screen intro ${active?'active':''}`} id="home" aria-labelledby="game-title">
    <div className="intro-copy"><div className="eyebrow"><span className="eyebrow-line"/> NUIT DE L'INFO 2026 <span className="tag">ARCADE / DOM</span></div>
      <h1 id="game-title">BREAK<br/><span>THE</span> WEB<span className="title-dot">.</span></h1>
      <p className="subtitle">Le web est cassé.<br/><strong>Réparons-le à coups de pixels.</strong></p>
      <p className="intro-text">Le virus a pris le contrôle du réseau. Pop-ups, pubs et liens brisés envahissent chaque page. Déploie Pingu, détruis le chaos et reprends le contrôle du DOM.</p>
      <div className="intro-actions"><button className="primary-button" onClick={onBegin}><span>▶</span> LANCER LA MISSION</button><button className="text-button" onClick={onHow}>COMMENT JOUER <span>↗</span></button></div>
      <div className="micro-proof"><span>01 — 03</span><i/><span>UNE PAGE. UN PINGU. ZÉRO POP-UP.</span></div>
    </div>
    <div className="hero-art" aria-label="Pingu, l'agent de nettoyage du web"><div className="hero-grid"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-code">&lt;div class="chaos"&gt;<br/>&nbsp;&nbsp;404 virus detected<br/>&lt;/div&gt;</div><div className="hero-badge">DOM<br/><small>AGENT</small></div><PinguAgent/><div className="hero-caption"><span>◉</span> AGENT P-01 <b>EN LIGNE</b></div><div className="float-card card-virus"><span>✳</span> VIRUS DETECTED <b>+99%</b></div><div className="float-card card-dom"><span>&lt;/&gt;</span> DOM STATUS <b>CHAOTIC</b></div><div className="hero-readout"><i/> DOM WATCH<strong>4,081 NODES / SCAN OK</strong>PLAYFIELD: LIVE HTML</div></div>
  </section>;
}

function Briefing({ active, onStart }) {
  return <section className={`screen how-screen ${active?'active':''}`} id="how" aria-labelledby="how-title"><div className="section-label">BRIEFING — PROTOCOLE 01</div><h2 id="how-title">COMMENT <span>JOUER</span></h2><p className="section-lead">Chaque brique est un vrai élément HTML. Quand tu frappes, tu modifies la page.</p><div className="briefing-grid"><article><b>01</b><h3>Déplace Pingu</h3><p>Flèches, A/D, souris ou doigt pour déplacer la plateforme.</p></article><article><b>02</b><h3>Garde la balle</h3><p>La balle rebondit. Relance avec Espace après une perte.</p></article><article><b>03</b><h3>Casse le DOM</h3><p>Détruis les composants, collecte les bonus et trouve THE BIG BUG.</p></article></div><button id="briefing-start" className="primary-button" onClick={onStart}>COMPRIS — J'Y VAIS <span>→</span></button></section>;
}

function GameScreen({ active, gameRef, soundOn, onToggleSound }) {
  return <section className={`screen game-screen ${active?'active':''}`} id="game" aria-label="Zone de jeu">
    <div className="hud"><div className="hud-cell"><small>SCORE</small><strong id="score">000000</strong></div><div className="hud-cell"><small>NIVEAU</small><strong id="level">01 <em>/ 03</em></strong></div><div className="hud-cell lives-cell"><small>VIES</small><strong id="lives" aria-label="3 vies">◆ ◆ ◆</strong></div><div className="hud-cell combo-cell"><small>COMBO</small><strong id="combo">×1</strong></div><div className="hud-controls"><button id="pause-button" className="hud-button" onClick={()=>gameRef.current?.pause()}>Ⅱ <span>PAUSE</span></button><button id="restart-button" className="hud-button" onClick={()=>gameRef.current?.start()}>↺ <span>RESTART</span></button></div></div>
    <div className="arena-wrap"><div className="arena" id="arena" aria-label="Terrain de jeu avec briques HTML"><div className="arena-scan" aria-hidden="true"/><div className="level-banner" id="level-banner" aria-live="polite"/><div id="bricks" className="brick-field"/><div id="obstacles" className="obstacle-layer"/><div id="boss" className="boss hidden" aria-label="The Big Bug"><div className="boss-eyes"><i/><i/><i/></div><div className="boss-core">BUG<span>!</span></div><div className="boss-health"><i id="boss-health-fill"/></div></div><div id="ball" className="ball" aria-label="Balle d'énergie"><span/></div><div id="paddle" className="paddle" aria-label="Plateforme de Pingu"><div className="paddle-glow"/><div className="paddle-pingu"><i/><b/></div><span className="paddle-line"/></div><div id="powerups" className="powerup-layer"/><div id="particles" className="particle-layer" aria-hidden="true"/><div id="floaters" className="floater-layer" aria-hidden="true"/><div className="game-overlay" id="game-overlay"><div className="overlay-panel"><span className="overlay-kicker" id="overlay-kicker">PRÊT, AGENT ?</span><h2 id="overlay-title">LE DOM<br/><span>T'ATTEND.</span></h2><p id="overlay-text">Appuie sur Espace ou clique pour lancer la balle.</p><button className="primary-button" id="overlay-action" onClick={()=>gameRef.current?.launch()}>LANCER <span>→</span></button></div></div></div></div>
    <div className="game-footer"><span><kbd>←</kbd> <kbd>→</kbd> OU <kbd>A</kbd> <kbd>D</kbd> <i>·</i> SOURIS / TACTILE</span><span id="objective">DÉTRUIS TOUS LES COMPOSANTS</span><button className="sound-inline" onClick={onToggleSound}>♫ <span className="sound-label">SON ON</span></button></div>
  </section>;
}

function Results({ active, onReplay }) {
  return <section className={`screen end-screen ${active?'active':''}`} id="end" aria-live="polite"><div className="end-glitch">DOM RESTAURÉ</div><div className="section-label" id="end-label">MISSION ACCOMPLIE</div><h2 id="end-title">LE WEB<br/><span>RESPIRE.</span></h2><p id="end-copy">Le Big Bug a été neutralisé. Beau travail, agent.</p><div className="final-stats"><div><small>SCORE FINAL</small><strong id="final-score">000000</strong></div><div><small>COMPOSANTS</small><strong id="final-bricks">00</strong></div><div><small>MEILLEUR COMBO</small><strong id="final-combo">×1</strong></div></div><button className="primary-button" id="replay-button" onClick={onReplay}>REJOUER LA MISSION <span>↻</span></button></section>;
}

function App() {
  const [screen, setScreen] = useState('home');
  const soundOn = useRef(true);
  const uiRef = useRef(null), audioRef = useRef(null), gameRef = useRef(null);
  if (!uiRef.current) uiRef.current = new UI({ onScreenChange: setScreen });
  if (!audioRef.current) audioRef.current = new AudioFX();
  useEffect(()=>{
    const game = new Game(audioRef.current, uiRef.current); gameRef.current = game;
    return ()=>{game.dispose();gameRef.current=null;};
  },[]);
  const toggleSound=()=>{soundOn.current=!soundOn.current;audioRef.current.setEnabled(soundOn.current);document.querySelectorAll('.sound-label').forEach(label=>label.textContent=soundOn.current?'SON ON':'SON OFF');};
  const start=()=>gameRef.current?.start();
  return <><div className="ambient ambient-a" aria-hidden="true"/><div className="ambient ambient-b" aria-hidden="true"/>
    <header className="topbar"><a className="wordmark" href="#home" aria-label="Pingu Protocol, accueil" onClick={(e)=>{e.preventDefault();uiRef.current.show('home');}}><span className="mark">BT<span>W</span></span><span className="wordmark-sub">PINGU PROTOCOL <i>◆</i></span></a><div className="top-right"><span className="online"><i/> RÉSEAU INFECTÉ</span><button className="icon-button" aria-label="Activer ou couper le son" title="Son" onClick={toggleSound}>♫ <span className="sound-label">SON ON</span></button></div></header>
    <main><Intro active={screen==='home'} onBegin={()=>uiRef.current.show('how')} onHow={()=>uiRef.current.show('how')}/><Briefing active={screen==='how'} onStart={start}/><GameScreen active={screen==='game'} gameRef={gameRef} soundOn={soundOn} onToggleSound={toggleSound}/><Results active={screen==='end'} onReplay={start}/></main>
    <footer className="site-footer"><span>© PINGU PROTOCOL <i>·</i> NUIT DE L'INFO 2026</span><span>FAIT AVEC DU HTML, DU CSS & UN PEU DE CHAOS <b>✳</b></span></footer>
    <dialog id="pause-dialog"><div className="dialog-kicker">PROTOCOLE EN PAUSE</div><h2>ON REPREND<br/><span>QUAND TU VEUX.</span></h2><p>Le réseau attend tes instructions.</p><button id="resume-button" className="primary-button" onClick={()=>gameRef.current?.resume()}>REPRENDRE <span>→</span></button></dialog>
    <div id="toast" className="toast" role="status" aria-live="polite"/>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
