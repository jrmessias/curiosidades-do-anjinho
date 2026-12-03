import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'

// Demonstração do Trunfo Dinossauros: 16 cartas (A e B de cada grupo), criança contra o computador.
// Regra do baralho: em todo atributo o maior valor ganha; o Trunfo (1B) vence todas, menos as cartas A.
const ATRIB = [['Tamanho', 'm'], ['Peso', 't'], ['Fósseis registrados', ''], ['Descrito em', ''], ['Viveu há', 'mi anos']]
const GRUPOS = ['Grandes caçadores', 'Raptores', 'Pescoçudos', 'Com chifres', 'Couraçados', 'Bico-de-pato', 'Répteis voadores', 'Do Brasil']
const COR = ['#f08c00', '#2f9e44', '#e03131', '#0c8599', '#e8590c', '#ae3ec9', '#1971c2', '#5c940d']
const TRUNFO = '1B'
const CARTAS = [
  ['1A', 'Giganotossauro', [12.5, 7, 4, 1995, 108], 'Seus fósseis foram achados na Argentina e o nome significa lagarto gigante do sul.'],
  ['1B', 'Tiranossauro', [12.3, 8.8, 85, 1905, 68], 'Seu nome completo significa rei dos lagartos tiranos.'],
  ['2A', 'Velociraptor', [1.8, 0.02, 20, 1924, 73], 'Tinha penas como as aves e vivia nos desertos da Mongólia.'],
  ['2B', 'Deinonico', [3.4, 0.07, 47, 1969, 107], 'Seu nome significa garra terrível, por causa da grande garra curva em cada pé.'],
  ['3A', 'Braquiossauro', [20, 38, 20, 1903, 151], 'Tinha as patas da frente mais longas que as de trás, como uma girafa gigante.'],
  ['3B', 'Diplodoco', [25, 13, 66, 1878, 151], 'Seu nome significa viga dupla, por causa de ossos especiais na cauda.'],
  ['4A', 'Tricerátopo', [8.5, 8, 166, 1889, 68], 'Seu nome significa cara com três chifres, e ele comia apenas plantas.'],
  ['4B', 'Estiracossauro', [5.3, 2.3, 10, 1913, 75], 'Tinha longos espinhos na borda do escudo e um grande chifre no focinho.'],
  ['5A', 'Anquilossauro', [7, 6.4, 16, 1908, 68], 'Tinha o corpo coberto de placas ósseas e uma clava pesada na ponta da cauda.'],
  ['5B', 'Estegossauro', [6.5, 3.5, 86, 1877, 150], 'Tinha placas nas costas, espinhos na cauda e um cérebro bem pequeno.'],
  ['6A', 'Parassaurolofo', [9.5, 5, 20, 1922, 75], 'Sua crista oca e comprida pode ter servido para produzir sons, como uma corneta.'],
  ['6B', 'Iguanodonte', [10, 4.5, 133, 1825, 124], 'Foi um dos primeiros dinossauros a receber nome e tinha um espinho no polegar.'],
  ['7A', 'Pteranodonte', [5.6, 0.05, 43, 1876, 85], 'Não era dinossauro: era um réptil voador sem dentes, com crista na cabeça.'],
  ['7B', 'Quetzalcoatlo', [10.5, 0.23, 8, 1975, 67], 'Réptil voador gigante cujo nome homenageia um deus asteca, a serpente emplumada.'],
  ['8A', 'Estauricossauro', [2.2, 0.01, 2, 1970, 233], 'Um dos dinossauros mais antigos do mundo, foi achado no Rio Grande do Sul.'],
  ['8B', 'Irritator', [7, 1, 1, 1996, 112], 'Ganhou esse nome porque seu crânio fóssil foi adulterado, irritando os cientistas.'],
].map(([cod, nome, v, curio]) => ({ cod, nome, v, curio, g: +cod[0] - 1 }))

const MAX = ATRIB.map((_, i) => Math.max(...CARTAS.map((c) => c.v[i])))
const MAX_RODADAS = 40
const img = (cod) => `${import.meta.env.BASE_URL}img/jogo/${cod}.webp`
const fmt = (v, i) => (i === 3 ? String(v) : v.toLocaleString('pt-BR', { maximumFractionDigits: 2 }))
const mola = { type: 'spring', stiffness: 260, damping: 22 }

function embaralhar(lista) {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

// 'eu' | 'pc' | 'empate', e o motivo quando o Trunfo decide
function comparar(eu, pc, at) {
  if (eu.cod === TRUNFO || pc.cod === TRUNFO) {
    const [t, o, quemT] = eu.cod === TRUNFO ? [eu, pc, 'eu'] : [pc, eu, 'pc']
    if (o.cod.endsWith('A')) return [quemT === 'eu' ? 'pc' : 'eu', `A carta ${o.cod} vence o Trunfo!`]
    return [quemT, `${t.nome} é o Trunfo: vence todas, menos as cartas A!`]
  }
  if (eu.v[at] === pc.v[at]) return ['empate', 'Empate! As cartas vão para o monte.']
  return [eu.v[at] > pc.v[at] ? 'eu' : 'pc', '']
}

// o computador escolhe o atributo em que a carta dele é mais forte em relação ao maior do baralho
const escolhaPc = (c) => c.v.map((v, i) => [v / MAX[i], i]).sort((a, b) => b[0] - a[0])[0][1]

function Carta({ c, escondida, at, res, lado }) {
  return (
    <div className="j-carta-cena">
      <motion.div className="j-carta" animate={{ rotateY: escondida ? 180 : 0 }} transition={{ duration: 0.7, ease: [0.3, 1.3, 0.5, 1] }}>
        <div className="j-face j-frente" style={{ '--g': COR[c.g] }}>
          <div className="j-topo">
            <span className="j-cod">{c.cod}</span>
            <div><b>{c.nome}</b><small>Grupo {c.g + 1} · {GRUPOS[c.g]}</small></div>
            {c.cod === TRUNFO && <span className="j-selo">TRUNFO</span>}
          </div>
          <div className="j-foto"><img src={img(c.cod)} alt={c.nome} draggable="false" /></div>
          {c.cod === TRUNFO && <div className="j-regra">Vence todas, exceto as cartas A</div>}
          <ul className="j-attrs">
            {ATRIB.map(([n, u], i) => (
              <li key={n} className={i === at ? `sel ${res === lado ? 'ganhou' : res === 'empate' ? 'empatou' : res ? 'perdeu' : ''}` : ''}>
                <span>{n}</span><b>{fmt(c.v[i], i)}<small>{u && ` ${u}`}</small></b>
              </li>
            ))}
          </ul>
          <p className="j-curio"><b>Você sabia?</b> {c.curio}</p>
        </div>
        <div className="j-face j-verso"><img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" /><span>TRUNFO</span><small>DINOSSAUROS</small></div>
      </motion.div>
    </div>
  )
}

function Botoes({ c, onEscolher, ativo }) {
  return (
    <div className="j-botoes" role="group" aria-label="Escolha um atributo">
      {ATRIB.map(([n, u], i) => (
        <motion.button key={n} disabled={!ativo} onClick={() => onEscolher(i)} whileHover={ativo ? { y: -3 } : {}} whileTap={ativo ? { scale: 0.94 } : {}}>
          <span>{n}</span><b>{fmt(c.v[i], i)}{u && ` ${u}`}</b>
        </motion.button>
      ))}
    </div>
  )
}

export default function Jogo() {
  const [eu, setEu] = useState([])
  const [pc, setPc] = useState([])
  const [monte, setMonte] = useState([])
  const [vez, setVez] = useState('eu')
  const [fase, setFase] = useState('inicio') // inicio | escolher | pensando | revelar | fim
  const [at, setAt] = useState(null)
  const [res, setRes] = useState(null)
  const [msg, setMsg] = useState('')
  const [rodada, setRodada] = useState(0)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const depois = (ms, f) => { clearTimeout(timer.current); timer.current = setTimeout(f, ms) }

  function comecar() {
    const b = embaralhar(CARTAS)
    setEu(b.slice(0, 8)); setPc(b.slice(8)); setMonte([]); setVez('eu'); setAt(null); setRes(null); setMsg(''); setRodada(1)
    setFase('escolher')
  }

  function jogar(i) {
    const [r, motivo] = comparar(eu[0], pc[0], i)
    setAt(i); setRes(r); setFase('revelar')
    setMsg(r === 'empate' ? 'As cartas vão para o monte.' : motivo)
    depois(2600, () => recolher(r))
  }

  function recolher(r) {
    const mesa = [eu[0], pc[0]]
    let e = eu.slice(1), p = pc.slice(1), m = [...monte, ...mesa]
    if (r === 'eu') { e = [...e, ...embaralhar(m)]; m = [] }
    if (r === 'pc') { p = [...p, ...embaralhar(m)]; m = [] }
    setEu(e); setPc(p); setMonte(m); setAt(null); setRes(null); setMsg('')
    const proxima = r === 'empate' ? vez : r
    setVez(proxima)
    if (!e.length || !p.length || rodada >= MAX_RODADAS) { setFase('fim'); return }
    setRodada(rodada + 1)
    if (proxima === 'pc') { setFase('pensando') } else setFase('escolher')
  }

  // vez do computador: pensa um pouco e escolhe
  useEffect(() => {
    if (fase !== 'pensando') return
    depois(1500, () => jogar(escolhaPc(pc[0])))
  }, [fase]) // eslint-disable-line react-hooks/exhaustive-deps

  const fim = fase === 'fim'
  const venceu = eu.length > pc.length
  return (
    <MotionConfig reducedMotion="user">
      <header className="topo j-topo-site">
        <div className="wrap">
          <a className="marca" href="./"><img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" width="52" height="52" />Curiosidades do Anjinho</a>
          <a className="btn btn-ouro j-ver" href="./#kits">Ver os kits</a>
        </div>
      </header>

      <main className="j-mesa">
        <div className="wrap">
          <div className="j-cab">
            <span className="rotulo">Demonstração · 16 de 32 cartas</span>
            <h1>Trunfo Dinossauros</h1>
          </div>

          {fase === 'inicio' && (
            <motion.div className="j-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="j-leque" aria-hidden="true">
                {['1A', '3B', '1B', '4A', '7B'].map((c, i) => (
                  <motion.img key={c} src={img(c)} alt="" initial={{ rotate: 0, y: 40, opacity: 0 }}
                    animate={{ rotate: (i - 2) * 9, y: Math.abs(i - 2) * 10, opacity: 1 }} transition={{ ...mola, delay: 0.1 * i }} />
                ))}
              </div>
              <h2>Como jogar</h2>
              <ol>
                <li>Cada um recebe 8 cartas. Você só vê a sua carta de cima.</li>
                <li>Na sua vez, escolha o número que você acha mais forte, como Tamanho ou Peso.</li>
                <li>O maior número ganha e leva as duas cartas. Quem ganha escolhe o próximo número.</li>
                <li>O Tiranossauro é o Trunfo: vence todas, menos as cartas A.</li>
                <li>Ganha quem ficar com todas as cartas, ou com mais cartas depois de {MAX_RODADAS} rodadas.</li>
              </ol>
              <motion.button className="btn btn-ouro j-comecar" onClick={comecar} whileTap={{ scale: 0.95 }}>Dar as cartas</motion.button>
            </motion.div>
          )}

          {fase !== 'inicio' && (
            <>
              <div className="j-placar">
                <Pilha rotulo="Você" n={eu.length} ativo={vez === 'eu' && !fim} />
                <div className="j-centro">
                  <span>Rodada {Math.min(rodada, MAX_RODADAS)}</span>
                  {monte.length > 0 && <motion.span className="j-monte" initial={{ scale: 0 }} animate={{ scale: 1 }}>Monte: {monte.length}</motion.span>}
                </div>
                <Pilha rotulo="Computador" n={pc.length} ativo={vez === 'pc' && !fim} />
              </div>

              {!fim && (
                <div className="j-duelo">
                  <AnimatePresence mode="popLayout">
                    <motion.div key={`eu-${eu[0]?.cod}-${rodada}`} className="j-lado"
                      initial={{ x: -260, rotate: -12, opacity: 0 }} animate={{ x: 0, rotate: 0, opacity: 1 }}
                      exit={res === 'pc' ? { x: 400, y: -40, rotate: 20, opacity: 0 } : { x: -300, rotate: -15, opacity: 0 }} transition={mola}>
                      <Carta c={eu[0]} escondida={false} at={at} res={res} lado="eu" />
                    </motion.div>
                  </AnimatePresence>

                  <div className="j-meio">
                    <AnimatePresence mode="wait">
                      {fase === 'escolher' && <motion.p key="e" className="j-aviso" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>Sua vez! Escolha um número da sua carta.</motion.p>}
                      {fase === 'pensando' && <motion.p key="p" className="j-aviso" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>O computador está escolhendo<span className="j-pontos"><i>.</i><i>.</i><i>.</i></span></motion.p>}
                      {fase === 'revelar' && (
                        <motion.div key="r" className={`j-res ${res}`} initial={{ scale: 0.3, rotate: -8, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={mola}>
                          <b>{res === 'eu' ? 'Você ganhou!' : res === 'pc' ? 'O computador ganhou' : 'Empate!'}</b>
                          {at !== null && <span>{ATRIB[at][0]}: {fmt(eu[0].v[at], at)} × {fmt(pc[0].v[at], at)}</span>}
                          {msg && <small>{msg}</small>}
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <span className="j-vs">VS</span>
                  </div>

                  <AnimatePresence mode="popLayout">
                    <motion.div key={`pc-${pc[0]?.cod}-${rodada}`} className="j-lado"
                      initial={{ x: 260, rotate: 12, opacity: 0 }} animate={{ x: 0, rotate: 0, opacity: 1 }}
                      exit={res === 'eu' ? { x: -400, y: -40, rotate: -20, opacity: 0 } : { x: 300, rotate: 15, opacity: 0 }} transition={mola}>
                      <Carta c={pc[0]} escondida={fase !== 'revelar'} at={at} res={res} lado="pc" />
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {!fim && <Botoes c={eu[0]} onEscolher={jogar} ativo={fase === 'escolher'} />}

              {fim && (
                <motion.div className="j-final" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={mola}>
                  {venceu && <Confete />}
                  <h2>{venceu ? 'Você venceu!' : eu.length === pc.length ? 'Empatou!' : 'O computador venceu!'}</h2>
                  <p>Você ficou com {eu.length} {eu.length === 1 ? 'carta' : 'cartas'} e o computador com {pc.length}.</p>
                  <div className="acoes">
                    <motion.button className="btn btn-roxo" onClick={comecar} whileTap={{ scale: 0.95 }}>Jogar de novo</motion.button>
                    <motion.a className="btn btn-ouro" href="./#kits" whileTap={{ scale: 0.95 }}>Quero o baralho completo</motion.a>
                  </div>
                  <p className="j-convite">O Kit Dinossauros traz as 32 cartas para imprimir e jogar em casa, com dezenas de atividades.</p>
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>
    </MotionConfig>
  )
}

function Pilha({ rotulo, n, ativo }) {
  return (
    <div className={ativo ? 'j-pilha ativo' : 'j-pilha'}>
      <div className="j-cartinhas" aria-hidden="true">
        {Array.from({ length: Math.min(n, 8) }, (_, i) => <i key={i} style={{ transform: `translate(${i * 2}px, ${-i * 2}px)` }} />)}
      </div>
      <div><span>{rotulo}</span><motion.b key={n} initial={{ scale: 1.6, color: '#ffd43b' }} animate={{ scale: 1, color: '#fbf5e6' }}>{n}</motion.b></div>
    </div>
  )
}

function Confete() {
  const pecas = Array.from({ length: 40 }, (_, i) => i)
  return (
    <div className="j-confete" aria-hidden="true">
      {pecas.map((i) => (
        <motion.i key={i} style={{ left: `${(i * 37) % 100}%`, background: COR[i % 8] }}
          initial={{ y: -40, rotate: 0, opacity: 1 }} animate={{ y: 520, rotate: 360 + i * 20, opacity: 0 }}
          transition={{ duration: 2.2 + (i % 5) * 0.3, delay: (i % 10) * 0.08, ease: 'easeIn' }} />
      ))}
    </div>
  )
}
