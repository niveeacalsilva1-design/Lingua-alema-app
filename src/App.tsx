import { useState } from 'react'

interface Card { id: number; german: string; portuguese: string; level: string; due: number }

const initialCards: Card[] = [
  { id: 1, german: 'der Tisch', portuguese: 'a mesa', level: 'A1', due: 0 },
  { id: 2, german: 'die Wohnung', portuguese: 'o apartamento', level: 'A1', due: 0 },
  { id: 3, german: 'das Wasser', portuguese: 'a água', level: 'A1', due: 0 },
]

function App() {
  const [cards, setCards] = useState<Card[]>(() => {
    const saved = localStorage.getItem('deutsch.cards')
    return saved ? JSON.parse(saved) : initialCards
  })
  const [tab, setTab] = useState('Início')
  const [reviewIndex, setReviewIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const saveCards = (next: Card[]) => {
    setCards(next)
    localStorage.setItem('deutsch.cards', JSON.stringify(next))
  }

  const review = (quality: number) => {
    const card = cards[reviewIndex]
    if (!card) return
    const intervals = [1, 3, 7, 14]
    card.due = Date.now() + intervals[quality] * 86400000
    saveCards([...cards])
    setReviewIndex((reviewIndex + 1) % cards.length)
    setRevealed(false)
  }

  const nav = ['Início', 'Minha trilha', 'Flashcards', 'Prática', 'Exames', 'Meu progresso']

  return (
    <div className="app">
      <aside>
        <div className="brand"><span>DE</span><div><b>Deutsch</b><small>BR</small></div></div>
        <nav>{nav.map(item => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</nav>
      </aside>
      <main>
        <header><div><small>Quarta-feira, 4 de dezembro</small><h1>Hallo, Alex!</h1></div><div className="streak">🔥 <b>7</b><small>dias</small></div></header>

        {tab === 'Início' && <>
          <section className="hero">
            <div><span>NÍVEL ATUAL</span><h2>A1 · Iniciante</h2><p>Continue sua jornada rumo à fluência</p></div>
            <div className="ring"><b>32%</b></div>
          </section>
          <section className="stats">
            <article><span>📚</span><div><small>Palavras aprendidas</small><b>248</b></div></article>
            <article><span>✓</span><div><small>Lições concluídas</small><b>18</b></div></article>
            <article><span>◷</span><div><small>Horas de estudo</small><b>12h 40m</b></div></article>
          </section>
          <div className="grid">
            <section className="card">
              <div className="section-title"><h3>Hoje</h3><button>Ver calendário</button></div>
              <div className="lesson"><span className="lesson-icon">Aa</span><div><small>GRAMÁTICA · A1</small><h4>Artigos definidos</h4><p>der, die, das</p></div><button>Estudar</button></div>
              <div className="lesson"><span className="lesson-icon">◉</span><div><small>AUDITIVO · A1</small><h4>No restaurante</h4><p>Pedido e situações cotidianas</p></div><button>Estudar</button></div>
            </section>
            <section className="card review"><h3>Revisão pendente</h3><b>{cards.length}</b><p>flashcards para revisar</p><button onClick={() => setTab('Flashcards')}>Revisar agora</button></section>
          </div>
        </>}

        {tab === 'Minha trilha' && <>
          <h2 className="page-title">Sua trilha de aprendizagem</h2>
          <div className="levels">{['A1','A2','B1','B2','C1','C2'].map((level,i)=><article key={level} className={i===0?'current':''}><b>{level}</b><span>{['Iniciante','Básico','Intermediário','Independente','Avançado','Domínio pleno'][i]}</span><div>{i===0?'32%':'Bloqueado'}</div></article>)}</div>
        </>}

        {tab === 'Flashcards' && <>
          <h2 className="page-title">Flashcards</h2>
          {cards.length ? <section className="flashcard"><small>{cards[reviewIndex % cards.length].level}</small><h2>{revealed ? cards[reviewIndex % cards.length].german : cards[reviewIndex % cards.length].portuguese}</h2>{revealed && <p>{cards[reviewIndex % cards.length].portuguese}</p>}<button onClick={() => setRevealed(!revealed)}>{revealed?'Ocultar':'Mostrar resposta'}</button>{revealed&&<div className="quality"><button onClick={()=>review(0)}>Difícil</button><button onClick={()=>review(2)}>Bom</button><button onClick={()=>review(3)}>Fácil</button></div>}</section> : <p>Adicione cartões para começar.</p>}
        </>}

        {tab === 'Prática' && <section className="practice"><h2>Pratique o alemão</h2><div className="grid"><article className="card"><h3>Lesen</h3><p>Leitura e interpretação</p></article><article className="card"><h3>Hören</h3><p>Compreensão auditiva</p></article><article className="card"><h3>Schreiben</h3><p>Produção escrita</p></article><article className="card"><h3>Artigos</h3><p>Casos e declinações</p></article></div></section>}

        {tab === 'Exames' && <section className="exams"><h2>Preparação para exames</h2>{['Goethe-Zertifikat','telc Deutsch','TestDaF'].map(name=><article className="card" key={name}><b>{name}</b><p>Níveis disponíveis e simulados oficiais adaptados.</p><button>Ver preparação</button></article>)}</section>}

        {tab === 'Meu progresso' && <section><h2>Meu progresso</h2><article className="card"><h3>Evolução por competência</h3><p>Lesen 72% · Hören 68% · Schreiben 54% · Sprechen 61%</p></article></section>}
      </main>
    </div>
  )
}

export default App
