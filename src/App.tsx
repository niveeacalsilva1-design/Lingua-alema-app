import { useState } from 'react'

interface Card { id: number; german: string; portuguese: string; level: string; due: number }
interface Exercise { prompt: string; question: string; options: string[]; answer: string }

const initialCards: Card[] = [
  { id: 1, german: 'der Tisch', portuguese: 'a mesa', level: 'A1', due: 0 },
  { id: 2, german: 'die Wohnung', portuguese: 'o apartamento', level: 'A1', due: 0 },
  { id: 3, german: 'das Wasser', portuguese: 'a água', level: 'A1', due: 0 },
]

const practiceExercises: Record<string, Exercise[]> = {
  Lesen: [
    { prompt: 'Anna wohnt in Berlin und trinkt morgens Kaffee.', question: 'Onde Anna mora?', options: ['Em Berlim', 'Em Hamburgo', 'Em Viena'], answer: 'Em Berlim' },
    { prompt: 'Der Zug fährt um neun Uhr ab.', question: 'A que horas o trem parte?', options: ['Às oito', 'Às nove', 'Às dez'], answer: 'Às nove' },
  ],
  Hören: [
    { prompt: 'Guten Morgen! Ich hätte gern einen Tee.', question: 'O que a pessoa gostaria de pedir?', options: ['Um café', 'Um chá', 'Uma água'], answer: 'Um chá' },
    { prompt: 'Der Bus kommt in fünf Minuten.', question: 'Quando o ônibus chega?', options: ['Em cinco minutos', 'Em dez minutos', 'Agora'], answer: 'Em cinco minutos' },
  ],
  Schreiben: [
    { prompt: 'Como se diz “Eu moro aqui” em alemão?', question: 'Escolha a frase correta.', options: ['Ich wohne hier.', 'Ich bin hier.', 'Ich trinke hier.'], answer: 'Ich wohne hier.' },
    { prompt: 'Como se diz “Bom dia” em alemão?', question: 'Escolha a frase correta.', options: ['Gute Nacht', 'Guten Morgen', 'Auf Wiedersehen'], answer: 'Guten Morgen' },
  ],
  Artigos: [
    { prompt: '___ Tisch (mesa)', question: 'Escolha o artigo definido correto.', options: ['der', 'die', 'das'], answer: 'der' },
    { prompt: '___ Wohnung (apartamento)', question: 'Escolha o artigo definido correto.', options: ['der', 'die', 'das'], answer: 'die' },
  ],
}

function App() {
  const [cards, setCards] = useState<Card[]>(() => {
    try {
      const saved = localStorage.getItem('deutsch.cards')
      return saved ? JSON.parse(saved) as Card[] : initialCards
    } catch {
      return initialCards
    }
  })
  const [tab, setTab] = useState('Início')
  const [reviewIndex, setReviewIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [practiceCategory, setPracticeCategory] = useState<string | null>(null)
  const [practiceIndex, setPracticeIndex] = useState(0)
  const [practiceAnswer, setPracticeAnswer] = useState<string | null>(null)
  const [practiceScore, setPracticeScore] = useState(0)

  const saveCards = (next: Card[]) => {
    setCards(next)
    localStorage.setItem('deutsch.cards', JSON.stringify(next))
  }

  const review = (quality: number) => {
    if (!cards.length) return
    const index = reviewIndex % cards.length
    const intervals = [1, 3, 7, 14]
    const next = cards.map((card, i) => i === index
      ? { ...card, due: Date.now() + intervals[quality] * 86400000 }
      : card)
    saveCards(next)
    setReviewIndex((index + 1) % cards.length)
    setRevealed(false)
  }

  const startPractice = (category: string) => {
    setPracticeCategory(category)
    setPracticeIndex(0)
    setPracticeAnswer(null)
    setPracticeScore(0)
  }

  const choosePracticeAnswer = (option: string) => {
    if (practiceAnswer !== null) return
    setPracticeAnswer(option)
    if (option === practiceExercises[practiceCategory!][practiceIndex].answer) {
      setPracticeScore(score => score + 1)
    }
  }

  const playPrompt = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'de-DE'
      window.speechSynthesis.speak(utterance)
    }
  }

  const nav = ['Início', 'Minha trilha', 'Flashcards', 'Prática', 'Exames', 'Meu progresso']
  const today = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())
  const currentCard = cards.length ? cards[reviewIndex % cards.length] : null
  const exerciseList = practiceCategory ? practiceExercises[practiceCategory] : []
  const currentExercise = exerciseList[practiceIndex]

  return (
    <div className="app">
      <aside>
        <div className="brand"><span>DE</span><div><b>Deutsch</b><small>BR</small></div></div>
        <nav>{nav.map(item => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</nav>
      </aside>
      <main>
        <header><div><small>{today}</small><h1>Hallo!</h1></div><div className="streak">🔥 <b>0</b><small>dias de ofensiva</small></div></header>

        {tab === 'Início' && <>
          <section className="hero">
            <div><span>NÍVEL ATUAL</span><h2>A1 · Iniciante</h2><p>Comece sua jornada rumo à fluência</p></div>
            <div className="ring"><b>0%</b></div>
          </section>
          <section className="stats">
            <article><span>📚</span><div><small>Palavras aprendidas</small><b>0</b></div></article>
            <article><span>✓</span><div><small>Lições concluídas</small><b>0</b></div></article>
            <article><span>◷</span><div><small>Horas de estudo</small><b>0h</b></div></article>
          </section>
          <div className="grid">
            <section className="card">
              <div className="section-title"><h3>Comece por aqui</h3></div>
              <div className="lesson"><span className="lesson-icon">Aa</span><div><small>GRAMÁTICA · A1</small><h4>Artigos definidos</h4><p>der, die, das</p></div><button onClick={() => setTab('Prática')}>Estudar</button></div>
              <div className="lesson"><span className="lesson-icon">◉</span><div><small>AUDITIVO · A1</small><h4>No restaurante</h4><p>Pedido e situações cotidianas</p></div><button onClick={() => setTab('Prática')}>Estudar</button></div>
            </section>
            <section className="card review"><h3>Vocabulário para estudar</h3><b>{cards.length}</b><p>cartões de exemplo disponíveis</p><button onClick={() => setTab('Flashcards')}>Estudar agora</button></section>
          </div>
        </>}

        {tab === 'Minha trilha' && <>
          <h2 className="page-title">Sua trilha de aprendizagem</h2>
          <div className="levels">{['A1','A2','B1','B2','C1','C2'].map((level,i)=><article key={level} className={i===0?'current':''}><b>{level}</b><span>{['Iniciante','Básico','Intermediário','Independente','Avançado','Domínio pleno'][i]}</span><div>{i===0?'0%':'Bloqueado'}</div></article>)}</div>
        </>}

        {tab === 'Flashcards' && <>
          <h2 className="page-title">Flashcards</h2>
          {currentCard ? <section className="flashcard"><small>{currentCard.level} · cartão de exemplo</small><h2>{revealed ? currentCard.german : currentCard.portuguese}</h2>{revealed && <p>{currentCard.portuguese}</p>}<button onClick={() => setRevealed(!revealed)}>{revealed?'Ocultar':'Mostrar resposta'}</button>{revealed&&<div className="quality"><button onClick={()=>review(0)}>Difícil</button><button onClick={()=>review(2)}>Bom</button><button onClick={()=>review(3)}>Fácil</button></div>}</section> : <p>Não há cartões disponíveis.</p>}
        </>}

        {tab === 'Prática' && <section className="practice">
          <h2>Pratique o alemão</h2>
          {!practiceCategory ? <>
            <p>Escolha uma atividade para começar:</p>
            <div className="grid">
              {[
                ['Lesen', 'Leitura e interpretação'],
                ['Hören', 'Compreensão auditiva'],
                ['Schreiben', 'Vocabulário e escrita'],
                ['Artigos', 'Pratique der, die e das'],
              ].map(([category, description]) => <article className="card" key={category}><h3>{category}</h3><p>{description}</p><button onClick={() => startPractice(category)}>Começar prática</button></article>)}
            </div>
          </> : currentExercise ? <section className="card practice-quiz">
            <button onClick={() => setPracticeCategory(null)}>← Todas as práticas</button>
            <small>{practiceCategory} · pergunta {practiceIndex + 1} de {exerciseList.length}</small>
            {practiceCategory === 'Hören' && <button onClick={() => playPrompt(currentExercise.prompt)}>🔊 Ouvir frase em alemão</button>}
            <h3>{practiceCategory === 'Hören' ? 'Ouça a frase e responda' : currentExercise.prompt}</h3>
            <p>{currentExercise.question}</p>
            <div className="practice-options">{currentExercise.options.map(option => <button key={option} disabled={practiceAnswer !== null} className={practiceAnswer === option ? (option === currentExercise.answer ? 'correct' : 'incorrect') : ''} onClick={() => choosePracticeAnswer(option)}>{option}</button>)}</div>
            {practiceAnswer !== null && <>
              <p role="status">{practiceAnswer === currentExercise.answer ? 'Correto! Muito bem.' : `Ainda não. A resposta correta é: ${currentExercise.answer}`}</p>
              <button onClick={() => { setPracticeIndex(index => index + 1); setPracticeAnswer(null) }}>{practiceIndex + 1 === exerciseList.length ? 'Ver resultado' : 'Próxima pergunta'}</button>
            </>}
          </section> : <section className="card"><h3>Prática concluída!</h3><p>Você acertou {practiceScore} de {exerciseList.length} perguntas.</p><button onClick={() => startPractice(practiceCategory)}>Tentar novamente</button><button onClick={() => setPracticeCategory(null)}>Escolher outra prática</button></section>}
        </section>}

        {tab === 'Exames' && <section className="exams"><h2>Preparação para exames</h2>{['Goethe-Zertifikat','telc Deutsch','TestDaF'].map(name=><article className="card" key={name}><b>{name}</b><p>Conheça os formatos de exame e prepare seus estudos.</p><button>Ver preparação</button></article>)}</section>}

        {tab === 'Meu progresso' && <section><h2>Meu progresso</h2><article className="card"><h3>Seu ponto de partida</h3><p>Você ainda não registrou sessões de estudo. Comece uma lição para acompanhar seu progresso.</p><p>Palavras aprendidas: 0 · Lições concluídas: 0 · Ofensiva: 0 dias</p></article></section>}
      </main>
    </div>
  )
}

export default App
