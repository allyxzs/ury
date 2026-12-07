import './style.css'

const YEAR = 84
const QUARTER = YEAR / 4
const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <div class="shell">
    <header class="topbar">
      <a class="brand" href="#home" aria-label="Ury início"><img src="/assets/ury-logo.png" alt=""/><span>ury<span class="brand-dot">.</span></span></a>
      <div class="topline"><span class="live-dot"></span> ATLAS SAZONAL <b>/</b> URANO</div>
      <a class="mission-link" href="https://science.nasa.gov/uranus/facts/" target="_blank" rel="noreferrer">DADOS PLANETÁRIOS <span>↗</span></a>
    </header>
    <main id="home">
      <section class="hero">
        <div class="eyebrow"><span></span> EXPLORAÇÃO DO SISTEMA SOLAR · 07</div>
        <h1>Quatro estações.<br/><em>Um planeta de lado.</em></h1>
        <p class="hero-copy">Descubra o ritmo extremo de Urano. Avance pelo seu ano de 84 anos terrestres e veja como a inclinação do planeta transforma a luz em estação.</p>
        <div class="hero-tags"><span>↗ INCLINAÇÃO AXIAL · 97,77°</span><i></i><span>ÓRBITA SOLAR · 84 ANOS</span></div>
      </section>

      <section class="atlas-card" aria-label="Explorador de estações de Urano">
        <div class="atlas-head">
          <div><div class="kicker">01 / NAVEGAÇÃO ORBITAL</div><h2>Um ano em Urano</h2></div>
          <div class="live-state"><span class="live-dot"></span><span id="run-state">OBSERVAÇÃO PAUSADA</span></div>
        </div>
        <div class="atlas-grid">
          <div class="orbit-view">
            <div class="view-note"><span></span> ÓRBITA VISTA DE CIMA <b>·</b> ILUSTRATIVA</div>
            <svg class="orbit-svg" viewBox="0 0 640 430" role="img" aria-label="Urano percorre sua órbita anual ao redor do Sol com o eixo inclinado">
              <defs>
                <radialGradient id="sun"><stop stop-color="#fff7d2"/><stop offset=".45" stop-color="#ffc86a"/><stop offset="1" stop-color="#df764b"/></radialGradient>
                <radialGradient id="uranus" cx="32%" cy="25%"><stop stop-color="#c2fff2"/><stop offset=".38" stop-color="#65d6cb"/><stop offset="1" stop-color="#237d91"/></radialGradient>
                <filter id="sunGlow"><feGaussianBlur stdDeviation="14"/></filter>
                <filter id="planetGlow"><feGaussianBlur stdDeviation="10"/></filter>
              </defs>
              <ellipse cx="320" cy="217" rx="220" ry="145" fill="none" stroke="#1b3940" stroke-dasharray="2 9"/>
              <ellipse cx="320" cy="217" rx="186" ry="122" fill="none" stroke="#285259" stroke-dasharray="3 8"/>
              <path d="M 506 217 A 186 122 0 1 1 505.99 217" fill="none" stroke="#428f89" stroke-width="1.5" opacity=".65"/>
              <path d="M 468 131 l 11 3 -8 8" fill="none" stroke="#a5e8d8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="320" cy="217" r="34" fill="#ffbb61" opacity=".15" filter="url(#sunGlow)"/>
              <circle cx="320" cy="217" r="19" fill="url(#sun)"/>
              <path d="M320 188v-14m0 86v-14m-29-29h-14m86 0h-14m-49-20-10-10m60 60-10-10m0-40 10-10m-60 60 10-10" stroke="#e6a968" stroke-width="2" stroke-linecap="round" opacity=".75"/>
              <text x="320" y="254" text-anchor="middle" class="sun-label">SOL</text>
              <g id="uranus-marker" transform="translate(506 217)">
                <circle r="31" fill="#71dbcf" opacity=".14" filter="url(#planetGlow)"/>
                <ellipse rx="17" ry="6" fill="none" stroke="#b1f5e9" stroke-width="1.3" opacity=".85" transform="rotate(-68)"/>
                <circle r="13" fill="url(#uranus)" stroke="#d3fff4" stroke-width="1.2"/>
                <path d="M-9-2q9-4 18 0M-8 4q8-3 16 0" fill="none" stroke="#b9fff0" stroke-opacity=".5" stroke-width="1.5"/>
                <path d="M-2-23L2 23" stroke="#dcfff6" stroke-width="1" opacity=".8"/>
              </g>
              <text id="planet-label" x="524" y="195" class="planet-label">URANO</text>
              <circle cx="320" cy="72" r="1.5" fill="#d2efe1"/><circle cx="142" cy="315" r="1.5" fill="#c7e2da"/><circle cx="425" cy="345" r="1" fill="#fff"/><circle cx="540" cy="282" r="1.5" fill="#d2efe1"/><circle cx="178" cy="128" r="1" fill="#fff"/><circle cx="94" cy="222" r="1.5" fill="#d2efe1"/>
            </svg>
            <div class="orbit-foot"><span class="planet-key"></span> URANO <span class="sun-key"></span> SOL <span class="foot-sep"></span> EIXO QUASE DEITADO</div>
          </div>
          <aside class="season-panel">
            <div class="panel-label">ANO URANIANO · TERRA COMO RELÓGIO</div>
            <div class="year-read"><span id="year-number">00.0</span><small>anos</small></div>
            <div class="year-track"><span id="year-fill"></span><i id="year-thumb"></i></div>
            <div class="track-labels"><span>INÍCIO DO ANO</span><span id="orbit-percent">0%</span></div>
            <div class="season-pill"><span class="season-symbol">✳</span><span id="season-name">PRIMAVERA NO NORTE</span></div>
            <div class="info-rule"></div>
            <div class="metric"><span>PRÓXIMO MARCO</span><strong id="next-event">SOLSTÍCIO DE VERÃO</strong></div>
            <div class="metric"><span>EM</span><strong id="next-in">21,0 <small>anos</small></strong></div>
            <div class="sunlight-block"><div class="light-head"><span>LUZ NO HEMISFÉRIO NORTE</span><b id="light-read">50%</b></div><div class="light-track"><span id="light-fill"></span></div><div class="light-labels"><span>NOITE POLAR</span><span>LUZ CONTÍNUA</span></div></div>
            <div class="control-area">
              <div class="control-caption"><label for="year-slider">AVANÇAR PELAS ESTAÇÕES</label><button id="reset" type="button">↺ reiniciar</button></div>
              <input id="year-slider" type="range" min="0" max="840" value="0" aria-label="Ano de Urano em anos terrestres" />
              <div class="range-labels"><span>0 anos</span><span>84 anos</span></div>
              <button id="play" class="play-button" type="button"><span class="play-symbol">▶</span><span id="play-label">Iniciar percurso</span><kbd>ESPAÇO</kbd></button>
              <div class="speed-row"><span>VELOCIDADE</span><button data-speed="0.5" type="button">0,5×</button><button class="selected" data-speed="1" type="button">1×</button><button data-speed="2" type="button">2×</button></div>
            </div>
          </aside>
        </div>
        <div class="season-timeline"><div class="timeline-label">ESTAÇÕES DO HEMISFÉRIO NORTE <span>21 ANOS POR ESTAÇÃO · MODELO SIMPLIFICADO</span></div>
          <div class="season-markers"><button class="season-marker current" data-year="0"><i></i><span>Equinócio</span><small>0 anos</small></button><button class="season-marker" data-year="21"><i></i><span>Solstício</span><small>21 anos</small></button><button class="season-marker" data-year="42"><i></i><span>Equinócio</span><small>42 anos</small></button><button class="season-marker" data-year="63"><i></i><span>Solstício</span><small>63 anos</small></button><button class="season-marker" data-year="84"><i></i><span>Volta completa</span><small>84 anos</small></button></div>
        </div>
      </section>

      <section class="story">
        <div class="story-head"><div><div class="kicker">02 / CADERNO PLANETÁRIO</div><h2>Estações em<br/><em>escala cósmica.</em></h2></div><p>O eixo de Urano está tão inclinado que, durante uma parte do ano, um polo inteiro pode ficar voltado para o Sol — e o outro mergulhado na noite.</p></div>
        <div class="fact-cards">
          <article class="fact"><div class="fact-tag">01 <span>INCLINAÇÃO</span></div><div class="fact-number">97,77<small>°</small></div><p>O eixo de rotação de Urano está inclinado quase 90° em relação ao plano de sua órbita.</p><div class="fact-foot">ROTAÇÃO QUASE DE LADO</div></article>
          <article class="fact featured"><div class="fact-tag">02 <span>ANO ORBITAL</span></div><div class="fact-number">84<small> anos</small></div><p>Uma volta completa ao redor do Sol dura cerca de 84 anos terrestres.</p><div class="fact-foot">UMA ESTAÇÃO ≈ 21 ANOS</div></article>
          <article class="fact night-fact"><div class="fact-tag">03 <span>LUZ POLAR</span></div><div class="polar-art"><span class="polar-globe"></span><span class="polar-axis"></span><span class="polar-sun"></span></div><p>Partes de um hemisfério podem passar até 42 anos sem receber luz solar direta.</p><div class="fact-foot">DIA OU NOITE POLAR PROLONGADOS</div></article>
        </div>
      </section>
      <footer><div class="footer-brand"><img src="/assets/ury-logo.png" alt=""/> ury<span>.</span></div><p>Uma volta de cada vez, rumo ao azul.</p><a href="https://science.nasa.gov/uranus/" target="_blank" rel="noreferrer">MISSÃO URANO ↗</a></footer>
    </main>
  </div>`

const slider = document.querySelector<HTMLInputElement>('#year-slider')!
const marker = document.querySelector<SVGGElement>('#uranus-marker')!
const planetLabel = document.querySelector<SVGTextElement>('#planet-label')!
const yearNumber = document.querySelector<HTMLElement>('#year-number')!
const yearFill = document.querySelector<HTMLElement>('#year-fill')!
const yearThumb = document.querySelector<HTMLElement>('#year-thumb')!
const orbitPercent = document.querySelector<HTMLElement>('#orbit-percent')!
const seasonName = document.querySelector<HTMLElement>('#season-name')!
const nextEvent = document.querySelector<HTMLElement>('#next-event')!
const nextIn = document.querySelector<HTMLElement>('#next-in')!
const lightRead = document.querySelector<HTMLElement>('#light-read')!
const lightFill = document.querySelector<HTMLElement>('#light-fill')!
const playButton = document.querySelector<HTMLButtonElement>('#play')!
const playLabel = document.querySelector<HTMLElement>('#play-label')!
const seasonMarkers = [...document.querySelectorAll<HTMLButtonElement>('.season-marker')]
let year = 0
let playing = false
let speed = 1
let lastFrame = 0
let raf = 0
const events = [0, 21, 42, 63, 84]
const eventNames = ['EQUINÓCIO DE PRIMAVERA', 'SOLSTÍCIO DE VERÃO', 'EQUINÓCIO DE OUTONO', 'SOLSTÍCIO DE INVERNO', 'EQUINÓCIO DE PRIMAVERA']

function render(value: number) {
  year = Math.max(0, Math.min(YEAR, value))
  const progress = year / YEAR
  const angle = -Math.PI / 2 + progress * Math.PI * 2
  const x = 320 + Math.cos(angle) * 186
  const y = 217 + Math.sin(angle) * 122
  marker.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`)
  planetLabel.setAttribute('x', String(x + (x > 320 ? 18 : -47)))
  planetLabel.setAttribute('y', String(y - 21))
  slider.value = String(Math.round(year * 10))
  yearNumber.textContent = year.toFixed(1)
  yearFill.style.width = `${progress * 100}%`
  yearThumb.style.left = `${progress * 100}%`
  orbitPercent.textContent = `${Math.round(progress * 100)}%`
  const cycleYear = year >= YEAR ? 0 : year
  const segment = cycleYear < 21 ? 0 : cycleYear < 42 ? 1 : cycleYear < 63 ? 2 : 3
  const seasonLabels = ['PRIMAVERA NO NORTE', 'VERÃO NO NORTE', 'OUTONO NO NORTE', 'INVERNO NO NORTE']
  seasonName.textContent = seasonLabels[segment]
  const nextIdx = events.findIndex((mark) => mark > year + .001)
  const idx = nextIdx < 0 ? 4 : nextIdx
  nextEvent.textContent = eventNames[idx]
  nextIn.innerHTML = `${Math.max(0, events[idx] - year).toFixed(1).replace('.', ',')} <small>anos</small>`
  const northernLight = Math.round(50 + 50 * Math.sin(progress * Math.PI * 2))
  lightRead.textContent = `${northernLight}%`
  lightFill.style.width = `${northernLight}%`
  seasonMarkers.forEach((button) => button.classList.toggle('current', Math.abs(Number(button.dataset.year) - year) < 1.1))
}
function animate(time: number) {
  if (!playing) return
  if (lastFrame) render(year + ((time - lastFrame) / 1000) * .55 * speed)
  lastFrame = time
  if (year >= YEAR) { render(0); lastFrame = time }
  raf = requestAnimationFrame(animate)
}
function setPlaying(value: boolean) {
  playing = value
  playButton.classList.toggle('is-playing', value)
  playButton.querySelector('.play-symbol')!.textContent = value ? 'Ⅱ' : '▶'
  playLabel.textContent = value ? 'Pausar percurso' : 'Iniciar percurso'
  document.querySelector('#run-state')!.textContent = value ? 'PERCURSO EM ANDAMENTO' : 'OBSERVAÇÃO PAUSADA'
  if (value) { lastFrame = 0; raf = requestAnimationFrame(animate) } else cancelAnimationFrame(raf)
}
slider.addEventListener('input', () => { if (playing) setPlaying(false); render(Number(slider.value) / 10) })
playButton.addEventListener('click', () => setPlaying(!playing))
document.querySelector('#reset')!.addEventListener('click', () => { setPlaying(false); render(0) })
for (const button of document.querySelectorAll<HTMLButtonElement>('.speed-row button')) button.addEventListener('click', () => {
  speed = Number(button.dataset.speed)
  document.querySelector('.speed-row .selected')?.classList.remove('selected')
  button.classList.add('selected')
})
for (const button of seasonMarkers) button.addEventListener('click', () => { setPlaying(false); render(Number(button.dataset.year)) })
document.addEventListener('keydown', (event) => {
  if (event.code === 'Space' && !(event.target instanceof HTMLInputElement)) { event.preventDefault(); setPlaying(!playing) }
})
render(0)
