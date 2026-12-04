import { useState } from 'react'

interface Card { id: number; german: string; portuguese: string; level: string; due: number }
interface Lesson { id: string; level: string; title: string; subtitle: string; explanation: string; examples: { german: string; portuguese: string }[]; quiz: { question: string; options: string[]; answer: string; explanation: string }[] }

const cards: Card[] = [
  { id: 1, german: 'der Tisch', portuguese: 'a mesa', level: 'A1', due: 0 },
  { id: 2, german: 'die Wohnung', portuguese: 'o apartamento', level: 'A1', due: 0 },
  { id: 3, german: 'das Wasser', portuguese: 'a água', level: 'A1', due: 0 },
]

const lessons: Lesson[] = [
  {
    id: 'articles', level: 'A1', title: 'Artigos definidos', subtitle: 'der, die, das',
    explanation: 'Em alemão, quase todos os substantivos têm gênero. O artigo mostra esse gênero: der é masculino, die é feminino ou plural, e das é neutro.',
    examples: [
      { german: 'der Tisch', portuguese: 'a mesa (masculino)' },
      { german: 'die Wohnung', portuguese: 'o apartamento (feminino)' },
      { german: 'das Wasser', portuguese: 'a água (neutro)' },
    ],
    quiz: [
      { question: 'Qual artigo acompanha “Tisch” (mesa)?', options: ['der', 'die', 'das'], answer: 'der', explanation: 'Tisch é masculino: der Tisch.' },
      { question: 'Qual artigo acompanha “Wohnung” (apartamento)?', options: ['der', 'die', 'das'], answer: 'die', explanation: 'Wohnung é feminino: die Wohnung.' },
    ],
  },
  {
    id: 'greetings', level: 'A1', title: 'Cumprimentar em alemão', subtitle: 'Saudações básicas',
    explanation: 'Use Guten Morgen pela manhã, Guten Tag durante o dia e Gute Nacht antes de dormir. Hallo é uma saudação informal para qualquer momento.',
    examples: [
      { german: 'Guten Morgen!', portuguese: 'Bom dia!' },
      { german: 'Hallo, wie geht es dir?', portuguese: 'Olá, como vai você?' },
      { german: 'Gute Nacht!', portuguese: 'Boa noite!' },
    ],
    quiz: [
      { question: 'Qual saudação é usada pela manhã?', options: ['Guten Morgen', 'Gute Nacht', 'Auf Wiedersehen'], answer: 'Guten Morgen', explanation: 'Guten Morgen significa “bom dia” pela manhã.' },
      { question: 'Como você diz “Olá, como vai você?”?', options: ['Hallo, wie geht es dir?', 'Gute Nacht!', 'Ich heiße Anna.'], answer: 'Hallo, wie geht es dir?', explanation: 'Essa é uma pergunta informal de cumprimento.' },
    ],
  },
  {
    id: 'present', level: 'A1', title: 'Apresentar-se', subtitle: 'Nome e origem',
    explanation: 'Ich heiße ... significa “Meu nome é ...”. Ich komme aus ... indica de onde você vem. Ich wohne in ... informa onde você mora.',
    examples: [
      { german: 'Ich heiße Marina.', portuguese: 'Meu nome é Marina.' },
      { german: 'Ich komme aus Brasilien.', portuguese: 'Eu venho do Brasil.' },
      { german: 'Ich wohne in Berlin.', portuguese: 'Eu moro em Berlim.' },
    ],
    quiz: [
      { question: 'Como se diz “Meu nome é Ana”?', options: ['Ich heiße Ana.', 'Ich wohne Ana.', 'Ich komme Ana.'], answer: 'Ich heiße Ana.', explanation: 'Ich heiße ... é usado para informar seu nome.' },
      { question: 'Qual frase significa “Eu moro em Berlim”?', options: ['Ich komme in Berlin.', 'Ich wohne in Berlin.', 'Ich heiße Berlin.'], answer: 'Ich wohne in Berlin.', explanation: 'Ich wohne in ... informa o local onde você mora.' },
    ],
  },
  {
    id: 'restaurant', level: 'A1', title: 'No restaurante', subtitle: 'Pedir e compreender',
    explanation: 'No restaurante, Ich hätte gern significa “eu gostaria de”. Eine Rechnung, bitte pede a conta. Danke significa obrigado e Bitte pode significar por favor ou de nada.',
    examples: [
      { german: 'Ich hätte gern einen Tee.', portuguese: 'Eu gostaria de um chá.' },
      { german: 'Die Speisekarte, bitte.', portuguese: 'O cardápio, por favor.' },
      { german: 'Die Rechnung, bitte.', portuguese: 'A conta, por favor.' },
    ],
    quiz: [
      { question: 'Como pedir um chá educadamente?', options: ['Ich hätte gern einen Tee.', 'Ich bin einen Tee.', 'Ich wohne einen Tee.'], answer: 'Ich hätte gern einen Tee.', explanation: 'Ich hätte gern é uma forma educada para pedir algo.' },
      { question: 'O que “Die Rechnung, bitte” significa?', options: ['O cardápio, por favor', 'A conta, por favor', 'A mesa, por favor'], answer: 'A conta, por favor', explanation: 'Die Rechnung significa “a conta”.' },
    ],
  },
]

function App() {
  const [tab, setTab] = useState('Início')
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [lessonStage, setLessonStage] = useState<'learn' | 'quiz' | 'done'>('learn')
  const [lessonIndex, setLessonIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [lessonScore, setLessonScore] = useState(0)
  const [reviewIndex, setReviewIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const openLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson)
    setLessonStage('learn')
    setLessonIndex(0)
    setSelectedAnswer(null)
    setLessonScore(0)
  }

  const startQuiz = () => {
    setLessonStage('quiz')
    setLessonIndex(0)
    setSelectedAnswer(null)
  }

  const answerLesson = (answer: string) => {
    if (!selectedLesson || selectedAnswer !== null) return
    setSelectedAnswer(answer)
    if (answer === selectedLesson.quiz[lessonIndex].answer) setLessonScore(score => score + 1)
  }

  const nextQuestion = () => {
    if (!selectedLesson) return
    if (lessonIndex + 1 >= selectedLesson.quiz.length) setLessonStage('done')
    else setLessonIndex(index => index + 1)
    setSelectedAnswer(null)
  }

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'de-DE'
    window.speechSynthesis.speak(utterance)
  }

  const nav = ['Início', 'Minha trilha', 'Flashcards', 'Prática', 'Exames', 'Meu progresso']
  const currentCard = cards[reviewIndex % cards.length]

  return (
    <div className="app">
      <aside>
        <div className="brand"><span>DE</span><div><b>Deutsch</b><small>BR</small></div></div>
        <nav>{nav.map(item => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</nav>
      </aside>
      <main>
        <header><div><small>Seu estudo de alemão</small><h1>Hallo!</h1></div><div className="streak">🔥 <b>0</b><small>dias</small></div></header>

        {tab === 'Início' && <>
          <section className="hero"><div><span>NÍVEL ATUAL</span><h2>A1 · Iniciante</h2><p>Aprenda alemão passo a passo</p></div><div className="ring"><b>0%</b></div></section>
          <section className="stats">
            <article><span>📚</span><div><small>Palavras aprendidas</small><b>0</b></div></article>
            <article><span>✓</span><div><small>Lições concluídas</small><b>0</b></div></article>
            <article><span>◷</span><div><small>Tempo de estudo</small><b>0h</b></div></article>
          </section>
          <section className="card"><div className="section-title"><h3>Próxima lição</h3></div><div className="lesson"><span className="lesson-icon">Aa</span><div><small>GRAMÁTICA · A1</small><h4>Artigos definidos</h4><p>Aprenda der, die e das</p></div><button onClick={() => { setTab('Prática'); openLesson(lessons[0]) }}>Aprender</button></div></section>
        </>}

        {tab === 'Minha trilha' && <><h2 className="page-title">Sua trilha de aprendizagem</h2><div className="levels">{['A1','A2','B1','B2','C1','C2'].map((level,i)=><article key={level} className={i===0?'current':''}><b>{level}</b><span>{['Iniciante','Básico','Intermediário','Independente','Avançado','Domínio pleno'][i]}</span><div>{i===0?'Comece aqui':'Bloqueado'}</div></article>)}</div></>}

        {tab === 'Flashcards' && <><h2 className="page-title">Flashcards</h2><section className="flashcard"><small>{currentCard.level}</small><h2>{revealed ? currentCard.german : currentCard.portuguese}</h2>{revealed && <p>{currentCard.portuguese}</p>}<button onClick={() => setRevealed(!revealed)}>{revealed?'Ocultar':'Mostrar resposta'}</button>{revealed&&<div className="quality"><button onClick={()=>{setReviewIndex(i=>i+1);setRevealed(false)}}>Estudar novamente</button></div>}</section></>}

        {tab === 'Prática' && <section className="practice">
          <h2>Lições de alemão</h2>
          {!selectedLesson ? <>
            <p>Leia a explicação, ouça os exemplos e depois responda às perguntas.</p>
            <div className="grid">{lessons.map(lesson => <article className="card" key={lesson.id}><small>{lesson.level}</small><h3>{lesson.title}</h3><p>{lesson.subtitle}</p><b>{lesson.examples.length} exemplos · {lesson.quiz.length} perguntas</b><br/><button onClick={() => openLesson(lesson)}>Começar lição</button></article>)}</div>
          </> : lessonStage === 'learn' ? <section className="card lesson-content">
            <button onClick={() => setSelectedLesson(null)}>← Todas as lições</button>
            <small>{selectedLesson.level} · Parte 1: explicação</small>
            <h3>{selectedLesson.title}</h3>
            <p>{selectedLesson.explanation}</p>
            <h4>Exemplos</h4>
            {selectedLesson.examples.map(example => <div className="lesson-example" key={example.german}><button onClick={() => speak(example.german)}>🔊</button><div><b>{example.german}</b><p>{example.portuguese}</p></div></div>)}
            <button className="primary" onClick={startQuiz}>Entendi — iniciar perguntas</button>
          </section> : lessonStage === 'quiz' ? <section className="card lesson-content">
            <button onClick={() => setSelectedLesson(null)}>← Todas as lições</button>
            <small>{selectedLesson.level} · Parte 2: prática · Pergunta {lessonIndex + 1} de {selectedLesson.quiz.length}</small>
            <h3>{selectedLesson.quiz[lessonIndex].question}</h3>
            <div className="practice-options">{selectedLesson.quiz[lessonIndex].options.map(option => <button key={option} disabled={selectedAnswer !== null} className={selectedAnswer === option ? (option === selectedLesson.quiz[lessonIndex].answer ? 'correct' : 'incorrect') : ''} onClick={() => answerLesson(option)}>{option}</button>)}</div>
            {selectedAnswer && <><p role="status"><b>{selectedAnswer === selectedLesson.quiz[lessonIndex].answer ? 'Correto!' : 'Veja a explicação:'}</b> {selectedLesson.quiz[lessonIndex].explanation}</p><button className="primary" onClick={nextQuestion}>{lessonIndex + 1 === selectedLesson.quiz.length ? 'Concluir lição' : 'Próxima pergunta'}</button></>}
          </section> : <section className="card lesson-content"><h3>Lição concluída! 🎉</h3><p>Você acertou {lessonScore} de {selectedLesson.quiz.length} perguntas.</p><button onClick={() => openLesson(selectedLesson)}>Repetir lição</button><button onClick={() => setSelectedLesson(null)}>Escolher outra lição</button></section>}
        </section>}

        {tab === 'Exames' && <section className="exams"><h2>Preparação para exames</h2>{['Goethe-Zertifikat','telc Deutsch','TestDaF'].map(name=><article className="card" key={name}><b>{name}</b><p>Pratique os formatos e competências exigidas pelo exame.</p></article>)}</section>}
        {tab === 'Meu progresso' && <section><h2>Meu progresso</h2><article className="card"><h3>Ponto de partida</h3><p>Conclua uma lição para registrar seu progresso.</p><p>Lições concluídas: 0 · Palavras aprendidas: 0 · Ofensiva: 0 dias</p></article></section>}
      </main>
    </div>
  )
}

export default App
