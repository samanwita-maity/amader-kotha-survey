import { useState } from 'react'
import { supabase } from './lib/supabase'
import './App.css'

const categories = [
  {
    id: 'food',
    icon: '🍲',
    title: 'খাবার ও স্বাদ',
    subtitle: 'Food & Taste',
    color: 'peach',
    questions: [
      { question: 'আপনার সবচেয়ে প্রিয় খাবার কোনটি?', options: ['বিরিয়ানি', 'মাছ-ভাত', 'মাংস-ভাত', 'ফুচকা', 'অন্যান্য'] },
      { question: 'আপনি কোন স্বাদ বেশি পছন্দ করেন?', options: ['মিষ্টি', 'ঝাল', 'টক', 'নোনতা'] },
      { question: 'আপনার পছন্দের খাবার কখন খেতে ভালো লাগে?', options: ['সকালে', 'দুপুরে', 'সন্ধ্যায়', 'রাতে'] },
    ],
  },
  {
    id: 'fashion',
    icon: '👗',
    title: 'পোশাক ও ফ্যাশন',
    subtitle: 'Fashion & Style',
    color: 'pink',
    questions: [
      { question: 'আপনি কোন পোশাক বেশি পছন্দ করেন?', options: ['শাড়ি', 'সালোয়ার-কামিজ', 'কুর্তা', 'জিন্স ও টপ', 'অন্যান্য'] },
      { question: 'আপনার পছন্দের পোশাকের ধরন কী?', options: ['ঐতিহ্যবাহী', 'আধুনিক', 'দুটিই ভালো লাগে'] },
      { question: 'কোন উৎসবে নতুন পোশাক কিনতে বেশি ভালো লাগে?', options: ['দুর্গাপূজা', 'দীপাবলি', 'ঈদ', 'পয়লা বৈশাখ', 'জন্মদিন'] },
    ],
  },
  {
    id: 'entertainment',
    icon: '🎬',
    title: 'সিনেমা ও বিনোদন',
    subtitle: 'Movies & Entertainment',
    color: 'purple',
    questions: [
      { question: 'আপনি কোন ধরনের সিনেমা বেশি পছন্দ করেন?', options: ['কমেডি', 'রোমান্স', 'থ্রিলার', 'অ্যাকশন', 'হরর'] },
      { question: 'কোন ভাষার সিনেমা দেখতে ভালো লাগে?', options: ['বাংলা', 'হিন্দি', 'ইংরেজি', 'দক্ষিণ ভারতীয়', 'অন্যান্য'] },
      { question: 'আপনি কীভাবে সিনেমা দেখতে পছন্দ করেন?', options: ['পরিবারের সঙ্গে', 'বন্ধুদের সঙ্গে', 'একা', 'যেকোনোভাবে'] },
    ],
  },
  {
    id: 'travel',
    icon: '🏔️',
    title: 'ভ্রমণ ও ঘোরাঘুরি',
    subtitle: 'Travel & Adventure',
    color: 'blue',
    questions: [
      { question: 'ছুটি কাটাতে কোথায় যেতে বেশি ভালো লাগে?', options: ['পাহাড়', 'সমুদ্র', 'জঙ্গল', 'ঐতিহাসিক স্থান'] },
      { question: 'আপনি কার সঙ্গে ভ্রমণ করতে পছন্দ করেন?', options: ['পরিবারের সঙ্গে', 'বন্ধুদের সঙ্গে', 'একা', 'যেকোনোভাবে'] },
      { question: 'আপনার স্বপ্নের ভ্রমণের জায়গা কোনটি?', options: ['দার্জিলিং', 'কাশ্মীর', 'গোয়া', 'রাজস্থান', 'অন্যান্য'] },
    ],
  },
  {
    id: 'culture',
    icon: '🎉',
    title: 'সংস্কৃতি ও উৎসব',
    subtitle: 'Culture & Festivals',
    color: 'yellow',
    questions: [
      { question: 'আপনার সবচেয়ে প্রিয় উৎসব কোনটি?', options: ['দুর্গাপূজা', 'দীপাবলি', 'পয়লা বৈশাখ', 'ঈদ', 'অন্যান্য'] },
      { question: 'কোন সাংস্কৃতিক অনুষ্ঠান দেখতে ভালো লাগে?', options: ['নাচ', 'গান', 'নাটক', 'মেলা'] },
      { question: 'আপনি কোন ঐতিহ্যটি ধরে রাখতে চান?', options: ['পারিবারিক উৎসব', 'বাংলা ভাষা ও সাহিত্য', 'ঐতিহ্যবাহী খাবার', 'লোকসংস্কৃতি'] },
    ],
  },
  {
    id: 'family',
    icon: '❤️',
    title: 'সম্পর্ক ও স্মৃতি',
    subtitle: 'Family & Memories',
    color: 'green',
    questions: [
      { question: 'পরিবারের সঙ্গে সময় কাটানোর কোন উপায়টি বেশি ভালো লাগে?', options: ['একসঙ্গে খাওয়া', 'গল্প করা', 'সিনেমা দেখা', 'ঘুরতে যাওয়া'] },
      { question: 'ছোটবেলার কোন স্মৃতিটি সবচেয়ে ভালো লাগে?', options: ['উৎসবের দিন', 'পরিবারের সঙ্গে ভ্রমণ', 'স্কুলের দিন', 'পরিবারের সঙ্গে কাটানো সময়'] },
      { question: 'পরিবারের সঙ্গে ছুটি কাটালে কী করতে চান?', options: ['ঘুরতে যেতে', 'বাড়িতে আনন্দ করতে', 'একসঙ্গে রান্না করতে', 'সিনেমা দেখতে'] },
    ],
  },
]

function App() {
  const [participantName, setParticipantName] = useState('')
  const [nameInput, setNameInput] = useState('')
  const [started, setStarted] = useState(false)

  const [activeCategory, setActiveCategory] = useState(null)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [submissionId, setSubmissionId] = useState('')
  const [matches, setMatches] = useState([])

  const startSurvey = (event) => {
    event.preventDefault()

    const cleanName = nameInput.trim()

    if (!cleanName) {
      setError('আগে তোমার একটি নাম লিখে নাও! 😊')
      return
    }

    setParticipantName(cleanName)
    setStarted(true)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectCategory = (category) => {
    setActiveCategory(category)
    setAnswers({})
    setSubmitted(false)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAnswer = (questionIndex, answer) => {
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: answer,
    }))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (Object.keys(answers).length !== activeCategory.questions.length) {
      setError('অনুগ্রহ করে সব প্রশ্নের উত্তর দিন।')
      return
    }

    setSaving(true)
    setError('')

    try {
      const submissionId = crypto.randomUUID()
      setSubmissionId(submissionId)
      const responseRows = activeCategory.questions.map((item, index) => ({
        submission_id: submissionId,
        participant_name: participantName,
        category: activeCategory.id,
        question: item.question,
        answer: answers[index],
      }))

      const { error: supabaseError } = await supabase
        .from('survey_responses')
        .insert(responseRows)

      if (supabaseError) {
  throw supabaseError
}

// Find participants with matching answers
const { data: matchData, error: matchError } = await supabase.rpc(
  'find_survey_matches',
  { p_submission_id: submissionId }
)

if (matchError) {
  console.error('Matching error:', matchError)
  setMatches([])
} else {
  setMatches(matchData || [])
}

setSubmitted(true)

      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      console.error('Survey submission error:', err)
      setError('দুঃখিত! আপনার উত্তর জমা হয়নি। আবার চেষ্টা করুন।')
    } finally {
      setSaving(false)
    }
  }

  const goHome = () => {
    setActiveCategory(null)
    setAnswers({})
    setSubmitted(false)
    setSaving(false)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">

      {!started ? (
        <main className="survey-page">
          <div
            className="survey-card"
            style={{
              maxWidth: '520px',
              margin: '60px auto',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '65px', marginBottom: '15px' }}>
              👨‍👩‍👧‍👦
            </div>

            <span className="eyebrow">✦ স্বাগতম আমাদের ছোট্ট জগতে ✦</span>

            <h1 style={{ margin: '15px 0' }}>
              আমাদের কথা ❤️
            </h1>

            <p style={{ marginBottom: '25px' }}>
              চলো, দেখি তোমার পছন্দ কার সঙ্গে মেলে!
              <br />
              শুরু করার আগে তোমার একটি নাম বেছে নাও।
            </p>

            <form onSubmit={startSurvey}>
              <input
                type="text"
                placeholder="তোমার নাম বা Nickname লিখো..."
                value={nameInput}
                onChange={(event) => {
                  setNameInput(event.target.value)
                  setError('')
                }}
                maxLength={30}
                autoComplete="off"
                style={{
                  width: '100%',
                  padding: '15px',
                  borderRadius: '12px',
                  border: '2px solid #eadde8',
                  fontSize: '16px',
                  marginBottom: '18px',
                  boxSizing: 'border-box',
                  outline: 'none',
                  textAlign: 'center',
                }}
              />

              {error && (
                <p role="alert" style={{ color: '#d62828' }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="primary-button"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                চলো শুরু করি! 🚀
              </button>
            </form>

            <p className="privacy-note" style={{ marginTop: '22px' }}>
              😊 আসল নাম দেওয়ার দরকার নেই।
              যেকোনো Nickname ব্যবহার করতে পারো!
              <br />
              No Gmail. No password. Just fun!
            </p>
          </div>
        </main>
      ) : (
        <>
          <nav className="navbar">
            <a href="#home" className="logo" onClick={goHome}>
              <span className="logo-icon">আ</span>
              <span>
                <strong>আমাদের কথা</strong>
                <small>একসাথে, এক গল্পে</small>
              </span>
            </a>

            <div className="nav-links">
              <a href="#home" onClick={goHome}>হোম</a>
              <a href="#categories" onClick={goHome}>বিষয়সমূহ</a>
              <a href="#about" onClick={goHome}>আমাদের সম্পর্কে</a>
            </div>

            <button className="nav-button" onClick={goHome}>
              বিষয় বেছে নিন ↗
            </button>
          </nav>

          <main>
            {!activeCategory ? (
              <>
                <section className="hero" id="home">
                  <div className="hero-content">
                    <span className="eyebrow">
                      ✦ স্বাগতম, {participantName}! ♡
                    </span>

                    <h1>
                      আপনার পছন্দ,<br />
                      <span>আমাদের পরিবারের গল্প!</span>
                    </h1>

                    <p>
                      খাবার, ভ্রমণ, সিনেমা কিংবা ছোটবেলার স্মৃতি —
                      আসুন জেনে নিই, আমাদের পরিবারের প্রত্যেকের
                      পছন্দ আর ভাবনাগুলো।
                    </p>

                    <a href="#categories" className="primary-button">
                      চলুন শুরু করি <span>→</span>
                    </a>

                    <div className="hero-note">
                      ♡ আপনার মতামতই এখানে সবচেয়ে গুরুত্বপূর্ণ
                    </div>
                  </div>

                  <div className="hero-art">
                    <div className="art-circle">
                      <span className="art-emoji">👨‍👩‍👧‍👦</span>
                    </div>
                    <div className="floating-card card-one">🍛 খাবার</div>
                    <div className="floating-card card-two">✈️ ভ্রমণ</div>
                    <div className="floating-card card-three">❤️ ভালোবাসা</div>
                  </div>
                </section>

                <section className="categories section" id="categories">
                  <div className="section-heading">
                    <span className="eyebrow">✦ আপনার পছন্দের জগৎ</span>
                    <h2>কোন বিষয়ে কথা বলবেন আজ?</h2>
                    <p>
                      আপনার পছন্দের একটি বিষয় বেছে নিয়ে জরিপে অংশ নিন।
                    </p>
                  </div>

                  <div className="category-grid">
                    {categories.map((category) => (
                      <button
                        className={`category-card ${category.color}`}
                        key={category.id}
                        onClick={() => selectCategory(category)}
                      >
                        <span className="category-icon">{category.icon}</span>
                        <h3>{category.title}</h3>
                        <p>{category.subtitle}</p>
                        <span className="card-arrow">↗</span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="about-section" id="about">
                  <span className="eyebrow">✦ আমাদের উদ্দেশ্য</span>
                  <h2>প্রত্যেকের মতামত,<br />প্রত্যেকের গল্প।</h2>
                  <p>
                    এই ছোট্ট উদ্যোগের উদ্দেশ্য হলো পরিবারের সদস্যদের
                    পছন্দ, অভিজ্ঞতা ও মতামতকে এক জায়গায় তুলে ধরা।
                    কারণ প্রত্যেকের গল্পই আলাদা, আর সেই গল্পগুলোই
                    আমাদের একসাথে রাখে।
                  </p>
                  <a href="#categories" className="secondary-button">
                    আমাদের সঙ্গে যোগ দিন →
                  </a>
                </section>
              </>
            ) : submitted ? (
              <section className="survey-page">
                <div className="survey-card success-card">
                  <div className="success-icon">💖</div>
                  <span className="eyebrow">✦ ধন্যবাদ, {participantName}!</span>

                  <h1>তোমার মতামতের জন্য অনেক ধন্যবাদ!</h1>

                  <p>
                    <strong>{activeCategory.title}</strong> বিষয়ে
                    তোমার উত্তরগুলো সফলভাবে সংরক্ষিত হয়েছে।
                  </p>

                  <div className="privacy-note">
  <p>তোমার পছন্দগুলো সংরক্ষিত হয়েছে। 💕</p>

  <h2>🎉 তোমার পছন্দের সঙ্গী!</h2>

  {matches.length > 0 ? (
    matches.map((match, index) => (
      <div
        key={index}
        style={{
          background: '#fff0f6',
          padding: '15px',
          borderRadius: '12px',
          margin: '12px 0',
        }}
      >
        <h3>💖 {participantName} + {match.participant_name}</h3>
        <p>
          তোমাদের {match.matched_answers} টি পছন্দ মিলেছে!
        </p>
        <strong>{match.match_percentage}% Match 🎊</strong>
      </div>
    ))
  ) : (
    <p>
      এখনো কোনো মিল খুঁজে পাওয়া যায়নি।
      অন্যরা উত্তর দিলে আবার দেখা যাবে! 😊
    </p>
  )}
</div>

                  <button className="primary-button" onClick={goHome}>
                    অন্য বিষয় বেছে নাও →
                  </button>
                </div>
              </section>
            ) : (
              <section className="survey-page">
                <button className="back-button" onClick={goHome}>
                  ← সব বিষয় দেখুন
                </button>

                <div className="survey-heading">
                  <span className="survey-main-icon">
                    {activeCategory.icon}
                  </span>

                  <span className="eyebrow">
                    ✦ {participantName}, তোমার মতামত জানতে চাই!
                  </span>

                  <h1>{activeCategory.title}</h1>
                  <p>{activeCategory.subtitle}</p>

                  <p className="privacy-note">
                    ♡ তোমার Nickname: <strong>{participantName}</strong>
                  </p>
                </div>

                <form className="survey-form" onSubmit={handleSubmit}>
                  <div className="progress-info">
                    <span>উত্তর দেওয়া হয়েছে</span>
                    <strong>
                      {Object.keys(answers).length} / {activeCategory.questions.length}
                    </strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${(Object.keys(answers).length / activeCategory.questions.length) * 100}%`,
                      }}
                    />
                  </div>

                  {activeCategory.questions.map((item, index) => (
                    <div className="question-card" key={index}>
                      <span className="question-number">
                        প্রশ্ন {index + 1}
                      </span>

                      <h3>{item.question}</h3>

                      <div className="answer-options">
                        {item.options.map((option) => (
                          <label className="answer-option" key={option}>
                            <input
                              type="radio"
                              name={`question-${index}`}
                              value={option}
                              checked={answers[index] === option}
                              onChange={() => handleAnswer(index, option)}
                              disabled={saving}
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}

                  {error && (
                    <p role="alert" style={{ color: '#d62828', textAlign: 'center' }}>
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="primary-button submit-button"
                    disabled={
                      saving ||
                      Object.keys(answers).length !== activeCategory.questions.length
                    }
                  >
                    {saving ? 'জমা হচ্ছে...' : 'উত্তর জমা দিন ♡'}
                  </button>

                  <p className="form-note">
                    সব প্রশ্নের উত্তর দেওয়ার পর জমা দাও।
                  </p>
                </form>
              </section>
            )}
          </main>

          <footer>
            <div className="footer-logo">আমাদের কথা ♡</div>
            <p>পরিবারের গল্প, সবার কণ্ঠে।</p>
            <small>© 2026 আমাদের কথা। ভালোবাসা দিয়ে তৈরি।</small>
          </footer>
        </>
      )}
    </div>
  )
}

export default App
