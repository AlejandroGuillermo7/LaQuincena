import { useEffect, useMemo, useState } from 'react';
import Barrito from './Barrito.jsx';
import Logo from './Logo.jsx';
import { MUNDOS, METAS, NIVELES, INSIGNIAS } from './data.js';

/* ---------- utilidades ---------- */
const CLAVE = 'la-quincena-react-v1';
const inicial = () => ({
  nombre: '', meta: null, quincena: 6000, listo: false,
  barras: { dinero: 50, bienestar: 50, metas: 50 },
  xp: 0, racha: 0, ultimoDia: null, hechas: {}, insignias: [], perfectas: 0,
});
const cargar = () => {
  try { const g = localStorage.getItem(CLAVE); if (g) return { ...inicial(), ...JSON.parse(g) }; } catch (e) { /* sin almacenamiento */ }
  return inicial();
};
const pesos = (n) => '$' + Math.round(n).toLocaleString('es-MX');
const clamp = (v) => Math.max(0, Math.min(100, v));
const TODAS = MUNDOS.flatMap((m) => m.lecciones.map((l) => ({ ...l, mundo: m })));
const fecha = (d) => d.toISOString().slice(0, 10);

function useEstado() {
  const [S, setS] = useState(cargar);
  useEffect(() => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) { /* nada */ } }, [S]);
  return [S, setS];
}

/* ---------- App ---------- */
export default function App() {
  const [S, setS] = useEstado();
  const [vista, setVista] = useState('mapa');
  const [leccion, setLeccion] = useState(null);
  const [fin, setFin] = useState(null);
  const [toast, setToast] = useState(null);
  const [ayuda, setAyuda] = useState(false);

  const meta = METAS.find((m) => m.id === S.meta) || METAS[0];
  const txt = (s) => s
    .replace(/\{Q\}/g, pesos(S.quincena))
    .replace(/\{Q10\}/g, pesos(S.quincena * 0.1))
    .replace(/\{META\}/g, meta.t.toLowerCase());

  const avisar = (em, msg) => { setToast({ em, msg }); setTimeout(() => setToast(null), 2200); };
  const irA = (v) => { setVista(v); setLeccion(null); setFin(null); window.scrollTo(0, 0); };

  if (!S.listo) return <Onboarding S={S} setS={setS} />;

  let contenido;
  if (fin) contenido = <Fin datos={fin} S={S} onSeguir={() => irA('mapa')} />;
  else if (leccion) {
    contenido = (
      <Leccion
        l={leccion} S={S} setS={setS} txt={txt}
        onCerrar={() => irA('mapa')}
        onTerminar={(f) => { setLeccion(null); setFin(f); window.scrollTo(0, 0); }}
      />
    );
  } else if (vista === 'logros') contenido = <Logros S={S} />;
  else contenido = <Mapa S={S} meta={meta} txt={txt} onAbrir={(l) => { setLeccion(l); window.scrollTo(0, 0); }} avisar={avisar} />;

  const reiniciar = () => {
    if (window.confirm('¿Borrar tu progreso y empezar de nuevo?')) { setS(inicial()); irA('mapa'); }
  };

  const chrome = !leccion && !fin;
  return (
    <div className="app">
      {chrome && <Encabezado S={S} onAyuda={() => setAyuda(true)} />}
      <div className={'marco' + (chrome ? ' con-lateral' : '')}>
        {chrome && (
          <aside className="lateral">
            <div className="lat-marca">
              <Logo size={50} />
              <div><b>La</b><b className="naranja">Quincena</b></div>
            </div>
            <button className={'lat-btn' + (vista === 'mapa' ? ' on' : '')} onClick={() => irA('mapa')}><span>🗺️</span>Ruta</button>
            <button className={'lat-btn' + (vista === 'logros' ? ' on' : '')} onClick={() => irA('logros')}><span>🏆</span>Logros</button>
            <button className="lat-btn" onClick={() => setAyuda(true)}><span>❓</span>Cómo jugar</button>
            <div className="espacio" />
            <button className="lat-mini" onClick={reiniciar}>↺ Reiniciar partida</button>
          </aside>
        )}
        {contenido}
      </div>
      {chrome && (
        <nav className="nav">
          <button className={vista === 'mapa' ? 'on' : ''} onClick={() => irA('mapa')}><span>🗺️</span>Ruta</button>
          <button className={vista === 'logros' ? 'on' : ''} onClick={() => irA('logros')}><span>🏆</span>Logros</button>
          <button onClick={reiniciar}><span>↺</span>Reiniciar</button>
        </nav>
      )}
      {ayuda && <Ayuda onCerrar={() => setAyuda(false)} />}
      {toast && <div className="toast"><span>{toast.em}</span>{toast.msg}</div>}
    </div>
  );
}

/* ---------- Encabezado ---------- */
function Encabezado({ S, onAyuda }) {
  return (
    <header className="enc">
      <div className="marca">
        <Logo size={36} />
        <span>La Quincena</span>
      </div>
      <div className="stats">
        <span className="stat pill" title="Racha de días">🔥 <b>{S.racha}</b><em>días</em></span>
        <span className="stat pill oro" title="Experiencia">◆ <b>{S.xp}</b><em>XP</em></span>
        <button className="pill boton" onClick={onAyuda}>? <em className="siempre">Cómo jugar</em></button>
      </div>
      <div className="greca" />
    </header>
  );
}

/* ---------- Onboarding: entrada → meta → quincena ---------- */
function Onboarding({ S, setS }) {
  const [paso, setPaso] = useState(0);
  const [nombre, setNombre] = useState(S.nombre);
  const set = (p) => setS((s) => ({ ...s, ...p }));
  const montos = [3000, 4500, 6000, 8000, 10000, 15000];
  const entrar = (e) => { e.preventDefault(); if (nombre.trim()) { set({ nombre: nombre.trim() }); setPaso(1); } };

  if (paso === 0) {
    return (
      <div className="app login">
        <div className="login-hero">
          <Barrito mood="feliz" size={200} className="flota" />
          <h1>La Quincena</h1>
          <p>Decisiones reales. Consecuencias reales.<br />Aprende a usar tu lana como un experto.</p>
          <ul className="login-puntos">
            <li>🗺️ 17 situaciones de la vida real</li>
            <li>💰 ❤️ 🎯 Cuida tu dinero, tu bienestar y tus metas</li>
            <li>🏆 Gana insignias y sube de nivel</li>
          </ul>
        </div>
        <form className="login-card" onSubmit={entrar}>
          <p className="sig-eti">Bienvenido</p>
          <h2>Entra a tu quincena</h2>
          <p className="login-sub">Soy <b>Barrito</b>, tu alcancía. Cada día te pongo una situación con tu dinero: tú decides y vemos qué pasa.</p>
          <label className="campo"><span>¿Cómo te llamas?</span>
            <input value={nombre} maxLength={20} placeholder="Nombre" autoFocus onChange={(e) => setNombre(e.target.value)} />
          </label>
          <button className="btn oro grande" type="submit" disabled={!nombre.trim()}>Entrar →</button>
          <p className="login-nota">🔒 Tu progreso se guarda</p>
        </form>
      </div>
    );
  }

  return (
    <div className="app onb">
      <div className="onb-pasos">{[1, 2].map((i) => <span key={i} className={i <= paso ? 'on' : ''} />)}</div>
      <button className="onb-atras" onClick={() => setPaso(paso - 1)}>← Atrás</button>

      {paso === 1 && (
        <>
          <Pregunta mood="wow">{S.nombre}, ¿cuál es tu gran meta?</Pregunta>
          <div className="metas">
            {METAS.map((m) => (
              <button key={m.id} className={'meta' + (S.meta === m.id ? ' sel' : '')} onClick={() => set({ meta: m.id })}>
                <span className="em">{m.em}</span>{m.t}
              </button>
            ))}
          </div>
          <div className="espacio" />
          <button className="btn" disabled={!S.meta} onClick={() => setPaso(2)}>Continuar</button>
        </>
      )}

      {paso === 2 && (
        <>
          <Pregunta mood="normal">¿Más o menos cuánto recibes por quincena? Así los ejemplos se parecen a tu vida.</Pregunta>
          <div className="chips">
            {montos.map((v) => (
              <button key={v} className={'chip' + (S.quincena === v ? ' sel' : '')} onClick={() => set({ quincena: v })}>{pesos(v)}</button>
            ))}
          </div>
          <label className="campo"><span>Otra cantidad</span>
            <input type="number" min="500" step="100" value={S.quincena}
              onChange={(e) => { const v = parseInt(e.target.value, 10); if (v > 0) set({ quincena: v }); }} />
          </label>
          <div className="espacio" />
          <button className="btn verde" onClick={() => set({ listo: true })}>Empezar a jugar</button>
        </>
      )}
    </div>
  );
}

function Pregunta({ mood, children }) {
  return (
    <div className="preg-onb">
      <Barrito mood={mood} size={84} />
      <div className="dialogo">{children}</div>
    </div>
  );
}

/* ---------- Barras ---------- */
function Barra({ nombre, valor, color, icono }) {
  return (
    <div className="barra">
      <div className="barra-et"><span>{icono} {nombre}</span><b style={{ color }}>{Math.round(valor)}</b></div>
      <div className="riel"><div className="relleno" style={{ width: `${valor}%`, background: color }} /></div>
    </div>
  );
}

const nivelDe = (xp) => [...NIVELES].reverse().find((n) => xp >= n.xp);
const siguienteNivel = (xp) => NIVELES.find((n) => n.xp > xp);
const animo = (b) => {
  const p = (b.dinero + b.bienestar + b.metas) / 3;
  return p >= 62 ? 'feliz' : p < 38 ? 'triste' : 'normal';
};


/* ---------- Piezas de la vista de computadora ---------- */
function Saludo({ S, titulo, sub }) {
  return (
    <div className="saludo-pc">
      <div>
        <h1>{titulo}</h1>
        <p>{sub}</p>
      </div>
      <div className="chip-jugador">
        <span className="avatar">{(S.nombre || '?')[0].toUpperCase()}</span>
        <div><small>Jugador</small><b>{S.nombre}</b></div>
      </div>
    </div>
  );
}

function Fichas({ S }) {
  const nv = nivelDe(S.xp);
  const hechas = Object.keys(S.hechas).length;
  const f = [
    { c: 'amarilla', em: '◆', v: S.xp, n: 'Experiencia' },
    { c: 'naranja', em: '🔥', v: S.racha, n: 'Días de racha' },
    { c: 'verde', em: '✓', v: `${hechas}/${TODAS.length}`, n: 'Decisiones' },
    { c: 'azul', em: nv.em, v: nv.n, n: 'Nivel' },
  ];
  return (
    <div className="fichas-pc">
      {f.map((x) => (
        <div key={x.n} className={'ficha-pc ' + x.c}>
          <span className="ficha-ic">{x.em}</span>
          <div><b>{x.v}</b><small>{x.n}</small></div>
        </div>
      ))}
    </div>
  );
}

function SiguienteParada({ l, onAbrir, txt }) {
  if (!l) {
    return (
      <section className="panel siguiente">
        <p className="sig-eti">Ruta completa</p>
        <h3 className="sig-titulo">¡Terminaste todas las estaciones! 🎉</h3>
        <p className="sig-texto">Puedes repetir cualquier estación para conseguir 3 estrellas.</p>
      </section>
    );
  }
  return (
    <section className="panel siguiente">
      <div className="sig-top">
        <p className="sig-eti">Tu siguiente parada</p>
        <span className="sig-linea" style={{ background: l.mundo.color }}>{l.mundo.nombre}</span>
      </div>
      <span className="sig-em">{l.em}</span>
      <h3 className="sig-titulo">{l.titulo}</h3>
      <p className="sig-texto">{txt(l.texto)}</p>
      <button className="btn oro grande" onClick={() => onAbrir(l)}>Tomar la decisión →</button>
    </section>
  );
}

/* ---------- Mapa: ruta tipo líneas de metro ---------- */
function Mapa({ S, meta, onAbrir, avisar, txt }) {
  const nv = nivelDe(S.xp);
  const sig = siguienteNivel(S.xp);
  const actualIdx = TODAS.findIndex((l) => !S.hechas[l.id]);
  const terminadas = Object.keys(S.hechas).length;
  const pctNivel = sig ? Math.round(((S.xp - nv.xp) / (sig.xp - nv.xp)) * 100) : 100;

  return (
    <main className="pantalla">
      <Saludo S={S} titulo={`¡Hola, ${S.nombre}! 👋`} sub="Aquí va tu quincena: decide bien y avanza en tu ruta." />
      <Fichas S={S} />

      <div className="cuerpo">
        <aside className="lado">
          <section className="panel perfil">
            <Barrito mood={animo(S.barras)} size={96} />
            <div className="perfil-txt">
              <p className="mini">Hola, {S.nombre}</p>
              <h2>{nv.em} {nv.n}</h2>
              <div className="riel delgado"><div className="relleno" style={{ width: `${pctNivel}%`, background: 'var(--oro)' }} /></div>
              <p className="mini">{sig ? `${sig.xp - S.xp} ◆ para ${sig.n}` : 'Nivel máximo alcanzado'}</p>
            </div>
          </section>

          <div className="solo-pc">
            <SiguienteParada l={actualIdx !== -1 ? TODAS[actualIdx] : null} onAbrir={onAbrir} txt={txt} />
          </div>

          <section className="panel">
            <h3 className="panel-titulo solo-pc">📊 Tus barras</h3>
            <Barra nombre="Dinero" icono="💰" valor={S.barras.dinero} color="var(--dinero)" />
            <Barra nombre="Bienestar" icono="❤️" valor={S.barras.bienestar} color="var(--bienestar)" />
            <Barra nombre="Metas" icono="🎯" valor={S.barras.metas} color="var(--metas)" />
          </section>

          <section className="panel meta-panel">
            <span className="em">{meta.em}</span>
            <div>
              <p className="mini">Tu meta</p>
              <h3>{meta.t}</h3>
              <p className="mini">{terminadas}/{TODAS.length} decisiones · quincena de {pesos(S.quincena)}</p>
            </div>
          </section>
        </aside>

        <div className="principal">
          <div className="ruta-head">
            <div>
              <p className="sig-eti solo-pc">Tu aventura</p>
              <h2 className="titulo-ruta">Tu ruta</h2>
              <p className="sub-ruta">Cada línea es una parte de tu vida financiera. Avanza estación por estación.</p>
            </div>
            <Barrito mood={animo(S.barras)} size={86} className="solo-pc flota" />
          </div>

          <div className="ruta">
            {MUNDOS.map((m, mi) => (
              <div className="linea" key={m.id} style={{ '--c': m.color }}>
                <div className="linea-head">
                  <span className="linea-num">L{mi + 1}</span>
                  <div>
                    <h3>{m.nombre}</h3>
                    <p>{m.desc}</p>
                  </div>
                  <span className="linea-em">{m.em}</span>
                </div>
                <ol className="estaciones">
                  {m.lecciones.map((l) => {
                    const i = TODAS.findIndex((x) => x.id === l.id);
                    const est = S.hechas[l.id];
                    const bloq = !est && actualIdx !== -1 && i > actualIdx;
                    const actual = i === actualIdx;
                    const cls = ['estacion', est && 'hecha', bloq && 'bloq', actual && 'actual'].filter(Boolean).join(' ');
                    return (
                      <li key={l.id}>
                        <button className={cls}
                          onClick={() => (bloq ? avisar('🔒', 'Primero termina la estación anterior') : onAbrir(TODAS[i]))}>
                          <span className="punto">{est ? '✓' : bloq ? '' : l.num}</span>
                          <span className="est-txt">
                            <b>{l.em} {l.titulo}</b>
                            <small>{est ? '★'.repeat(est) + '☆'.repeat(3 - est) : actual ? 'Siguiente parada' : bloq ? 'Bloqueada' : 'Disponible'}</small>
                          </span>
                          {actual && <span className="ir">Jugar →</span>}
                        </button>
                      </li>
                    );
                  })}
                </ol>
                {mi < MUNDOS.length - 1 && <div className="transbordo">Transbordo</div>}
              </div>
            ))}
          </div>
          <p className="pie">La Quincena · Los montos son ejemplos educativos.</p>
        </div>
      </div>
    </main>
  );
}

/* ---------- Lección ---------- */
function Leccion({ l, S, setS, txt, onCerrar, onTerminar }) {
  const [elegida, setElegida] = useState(null);
  const [res, setRes] = useState(null);
  const pos = TODAS.findIndex((x) => x.id === l.id);

  const decidir = () => {
    const o = l.ops[elegida];
    const [dd, db, dm] = o.d;
    const xp = { 3: 15, 2: 8, 1: 3 }[o.c];
    let nuevas = [];
    setS((s) => {
      const n = {
        ...s,
        barras: { dinero: clamp(s.barras.dinero + dd), bienestar: clamp(s.barras.bienestar + db), metas: clamp(s.barras.metas + dm) },
        xp: s.xp + xp,
        hechas: { ...s.hechas, [l.id]: Math.max(s.hechas[l.id] || 0, o.c) },
        perfectas: s.perfectas + (o.c === 3 ? 1 : 0),
        insignias: [...s.insignias],
      };
      const hoy = fecha(new Date());
      if (n.ultimoDia !== hoy) {
        const ayer = fecha(new Date(Date.now() - 864e5));
        n.racha = n.ultimoDia === ayer ? n.racha + 1 : 1;
        n.ultimoDia = hoy;
      }
      nuevas = revisarInsignias(n);
      return n;
    });
    setRes({ o, xp, nuevas: () => nuevas });
    if (o.c === 3) confeti();
  };

  const tipo = res ? (res.o.c === 3 ? 'bien' : res.o.c === 2 ? 'regular' : 'mal') : null;
  const mood = res ? { bien: 'feliz', regular: 'wow', mal: 'triste' }[tipo] : 'normal';
  const titulos = { bien: '¡Gran decisión!', regular: 'Nada mal…', mal: 'Eso salió caro' };

  return (
    <main className="leccion">
      <div className="lec-top">
        <button className="cerrar" onClick={onCerrar} aria-label="Cerrar">✕</button>
        <div className="riel"><div className="relleno" style={{ width: `${(pos / TODAS.length) * 100}%`, background: 'var(--verde)' }} /></div>
        <span className="lec-linea" style={{ background: l.mundo.color }}>{l.mundo.em}</span>
      </div>

      <article className="carta">
        <div className="carta-borde">
          <span className="carta-num">{String(l.num).padStart(2, '0')}</span>
          <span className="carta-em">{l.em}</span>
          <h2 className="carta-titulo">{l.titulo}</h2>
        </div>
      </article>

      <div className="situacion">
        <Barrito mood={mood} size={74} className={res ? 'brinca' : ''} />
        <p className="dialogo">{txt(l.texto)}</p>
      </div>

      <h3 className="pregunta">{l.pregunta}</h3>
      <div className="opciones">
        {l.ops.map((o, i) => (
          <button key={i} disabled={!!res} className={'op' + (elegida === i ? ' sel' : '')} onClick={() => setElegida(i)}>
            <span className="letra">{'ABCD'[i]}</span><span>{txt(o.t)}</span>
          </button>
        ))}
      </div>
      <div className="espacio" />
      {!res && <button className="btn verde" disabled={elegida === null} onClick={decidir}>Decidir</button>}

      {res && (
        <>
          <div className="velo" />
          <section className={'resultado ' + tipo}>
            <div className="res-head">
              <Barrito mood={mood} size={64} />
              <div>
                <h3>{titulos[tipo]}</h3>
                <p>{'★'.repeat(res.o.c)}{'☆'.repeat(3 - res.o.c)} · +{res.xp} ◆</p>
              </div>
            </div>
            <p className="res-texto">{txt(res.o.r)}</p>
            <div className="deltas">
              {[['💰', 'Dinero', res.o.d[0]], ['❤️', 'Bienestar', res.o.d[1]], ['🎯', 'Metas', res.o.d[2]]].map(([em, n, v]) => (
                <div className="delta" key={n}>{em} {n}<b className={v >= 0 ? 'pos' : 'neg'}>{v > 0 ? '+' : ''}{v}</b></div>
              ))}
            </div>
            <div className="dato"><strong>💡 {l.dato[0]}</strong>{l.dato[1]}</div>
            <div className="acciones">
              {res.o.c < 3 && <button className="btn claro" onClick={() => { setRes(null); setElegida(null); }}>Reintentar</button>}
              <button className="btn verde" onClick={() => onTerminar({ xp: res.xp, nuevas: res.nuevas() })}>Continuar</button>
            </div>
          </section>
        </>
      )}
    </main>
  );
}

function revisarInsignias(s) {
  const nuevas = [];
  const dar = (id) => { if (!s.insignias.includes(id)) { s.insignias.push(id); nuevas.push(id); } };
  if (Object.keys(s.hechas).length >= 1) dar('primera');
  if (s.racha >= 3) dar('racha3');
  MUNDOS.forEach((m) => { if (m.lecciones.every((l) => s.hechas[l.id])) dar('mundo_' + m.id); });
  if (s.perfectas >= 5) dar('perfecto');
  const b = s.barras;
  if (b.dinero >= 70 && b.bienestar >= 70 && b.metas >= 70) dar('equilibrio');
  return nuevas;
}

/* ---------- Fin de lección ---------- */
function Fin({ datos, S, onSeguir }) {
  const nv = nivelDe(S.xp);
  useEffect(() => { if (datos.nuevas.length) confeti(); }, [datos]);
  return (
    <main className="fin">
      <Barrito mood="feliz" size={160} className="brinca" />
      <h2>Decisión tomada</h2>
      <p>Cada decisión cuenta. Así se construye una buena quincena.</p>
      <div className="premios">
        <div><small>Experiencia</small><b>+{datos.xp} ◆</b></div>
        <div><small>Racha</small><b>🔥 {S.racha}</b></div>
        <div><small>Nivel</small><b className="chico">{nv.em} {nv.n}</b></div>
      </div>
      {datos.nuevas.length > 0 && (
        <div className="panel nueva-ins">
          <small>Nueva insignia</small>
          {datos.nuevas.map((id) => { const i = INSIGNIAS.find((x) => x.id === id); return <b key={id}>{i.em} {i.n}</b>; })}
        </div>
      )}
      <button className="btn verde" onClick={onSeguir}>Volver a la ruta</button>
    </main>
  );
}

/* ---------- Logros ---------- */
function Logros({ S }) {
  const nv = nivelDe(S.xp);
  const ganadas = useMemo(() => new Set(S.insignias), [S.insignias]);
  return (
    <main className="pantalla">
      <Saludo S={S} titulo="Tus logros 🏆" sub={`Llevas ${ganadas.size} de ${INSIGNIAS.length} insignias. Cada una es una buena decisión.`} />
      <Fichas S={S} />
      <div className="cuerpo">
        <aside className="lado">
          <section className="panel perfil">
            <Barrito mood="feliz" size={84} />
            <div className="perfil-txt"><h2>Tus logros</h2><p className="mini">{ganadas.size} de {INSIGNIAS.length} insignias</p></div>
          </section>
          <section className="panel">
            <h3 className="panel-titulo">🪜 Niveles</h3>
            <div className="niveles">
              {NIVELES.map((n) => (
                <div key={n.n} className={'nv' + (n === nv ? ' on' : '')}><span>{n.em}</span>{n.n}<small>{n.xp} ◆</small></div>
              ))}
            </div>
          </section>
        </aside>
        <div className="principal">
          <h2 className="titulo-ruta">Insignias</h2>
          <div className="insignias">
            {INSIGNIAS.map((i) => (
              <div key={i.id} className={'ins' + (ganadas.has(i.id) ? '' : ' no')}>
                <span className="em">{i.em}</span><h4>{i.n}</h4><p>{i.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

/* ---------- Cómo jugar ---------- */
function Ayuda({ onCerrar }) {
  return (
    <>
      <div className="velo" onClick={onCerrar} />
      <section className="ayuda">
        <div className="res-head"><Barrito mood="normal" size={64} /><h3>¿Cómo se juega?</h3></div>
        <ol>
          <li><b>Elige una estación</b> de tu ruta. Cada una es una situación real con tu dinero.</li>
          <li><b>Toma una decisión.</b> No hay trampa: piensa qué harías de verdad.</li>
          <li><b>Mira las consecuencias</b> en tus 3 barras: 💰 Dinero, ❤️ Bienestar y 🎯 Metas.</li>
          <li><b>Aprende el dato</b> de 1 minuto y gana experiencia ◆, estrellas e insignias.</li>
          <li><b>Juega cada día</b> para mantener tu racha 🔥 y subir de nivel.</li>
        </ol>
        <p className="mini">No se trata de gastar menos, sino de gastar en lo que de verdad te importa.</p>
        <button className="btn verde" onClick={onCerrar}>¡Entendido!</button>
      </section>
    </>
  );
}

/* ---------- Confeti ---------- */
function confeti() {
  const c = document.createElement('div');
  c.className = 'confeti';
  const col = ['#B4472B', '#D4A246', '#1E7A5A', '#24407A', '#B8325E', '#4E3A7A'];
  for (let i = 0; i < 50; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = col[i % col.length];
    p.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
    p.style.animationDelay = Math.random() * 0.4 + 's';
    c.appendChild(p);
  }
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 3600);
}
