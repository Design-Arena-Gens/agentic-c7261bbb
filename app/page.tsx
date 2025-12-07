'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0)
  const [autoPlay, setAutoPlay] = useState(false)

  const scenes = [
    {
      text: "राजस्थान की तपती धरती पर रहने वाली एक दादी को हमेशा से ठंड पसंद थी।",
      scene: 'desert'
    },
    {
      text: "एक दिन दादी ने सोचा— \"क्यों न मैं यहाँ गरमी में एक बर्फ़ का घर बना लूँ!\"",
      scene: 'thinking'
    },
    {
      text: "दादी मैदान में पहुँची और ठंडी–ठंडी जादुई बर्फ़ इकट्ठा करने लगी। लेकिन बर्फ़ उठाते-उठाते उनका हाथ थक गया।",
      scene: 'collecting'
    },
    {
      text: "तभी पेड़ पर बैठा एक शरारती बंदर उछलकर नीचे आया और बोला— \"दादी, मैं मदद करूँ?\"",
      scene: 'monkey'
    },
    {
      text: "दादी हँसकर बोलीं— \"क्यों नहीं बेटा, आज हम दोनों मिलकर राजस्थान में बर्फ़ का महल बनाएँगे!\"",
      scene: 'agreement'
    },
    {
      text: "दोनों ने मिलकर गोल–गोल बर्फ़ के ब्लॉक बनाए, उन्हें जोड़कर एक सुंदर सफेद घर तैयार किया।",
      scene: 'building'
    },
    {
      text: "दादी ने दरवाज़े पर एक छोटी रंगोली भी बना दी—बर्फ़ की बनी हुई!",
      scene: 'rangoli'
    },
    {
      text: "अंत में बंदर ने अपनी पूँछ से घर की छत साफ की और बोला— \"दादी, ये घर तो पूरा राजसी लग रहा है!\"",
      scene: 'cleaning'
    },
    {
      text: "दादी बोलीं— \"तूने मदद की है न, इसलिए ये बर्फ़ का घर और भी खास बन गया।\"",
      scene: 'praise'
    },
    {
      text: "शाम होने तक दोनों उस ठंडे घर में बैठकर छाछ पीते हुए राजस्थान की गर्मी से बचते रहे।",
      scene: 'ending'
    }
  ]

  useEffect(() => {
    if (autoPlay) {
      const timer = setTimeout(() => {
        if (currentScene < scenes.length - 1) {
          setCurrentScene(currentScene + 1)
        } else {
          setAutoPlay(false)
        }
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [currentScene, autoPlay, scenes.length])

  const nextScene = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(currentScene + 1)
    }
  }

  const prevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(currentScene - 1)
    }
  }

  const restartStory = () => {
    setCurrentScene(0)
    setAutoPlay(false)
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>दादी और बर्फ़ का घर</h1>
        <h2 className={styles.subtitle}>Dadi aur Barf ka Ghar</h2>

        <div className={styles.storyContainer}>
          <div className={styles.sceneBox}>
            <SceneAnimation scene={scenes[currentScene].scene} />
          </div>

          <div className={styles.textBox}>
            <p className={styles.storyText}>{scenes[currentScene].text}</p>
          </div>

          <div className={styles.controls}>
            <button
              onClick={prevScene}
              disabled={currentScene === 0}
              className={styles.button}
            >
              ← पिछला
            </button>

            <span className={styles.pageIndicator}>
              {currentScene + 1} / {scenes.length}
            </span>

            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className={`${styles.button} ${autoPlay ? styles.playing : ''}`}
            >
              {autoPlay ? '⏸ रोकें' : '▶ ऑटो-प्ले'}
            </button>

            {currentScene === scenes.length - 1 ? (
              <button onClick={restartStory} className={styles.button}>
                🔄 फिर से शुरू करें
              </button>
            ) : (
              <button
                onClick={nextScene}
                disabled={currentScene === scenes.length - 1}
                className={styles.button}
              >
                अगला →
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

function SceneAnimation({ scene }: { scene: string }) {
  return (
    <div className={styles.animation}>
      {scene === 'desert' && <DesertScene />}
      {scene === 'thinking' && <ThinkingScene />}
      {scene === 'collecting' && <CollectingScene />}
      {scene === 'monkey' && <MonkeyScene />}
      {scene === 'agreement' && <AgreementScene />}
      {scene === 'building' && <BuildingScene />}
      {scene === 'rangoli' && <RangoliScene />}
      {scene === 'cleaning' && <CleaningScene />}
      {scene === 'praise' && <PraiseScene />}
      {scene === 'ending' && <EndingScene />}
    </div>
  )
}

function DesertScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.sun}>☀️</div>
      <div className={styles.dadi}>👵</div>
      <div className={styles.desert}>🏜️</div>
      <div className={styles.heatWave}>🌊</div>
    </div>
  )
}

function ThinkingScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.dadi}>👵</div>
      <div className={styles.thoughtBubble}>💭</div>
      <div className={styles.iceCube}>🧊</div>
      <div className={styles.house}>🏠</div>
    </div>
  )
}

function CollectingScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.dadi}>👵</div>
      <div className={styles.iceCube}>🧊</div>
      <div className={styles.iceCube2}>🧊</div>
      <div className={styles.tired}>😓</div>
    </div>
  )
}

function MonkeyScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.tree}>🌳</div>
      <div className={styles.monkey}>🐒</div>
      <div className={styles.dadi}>👵</div>
      <div className={styles.speech}>💬</div>
    </div>
  )
}

function AgreementScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.dadi}>👵</div>
      <div className={styles.monkey}>🐒</div>
      <div className={styles.handshake}>🤝</div>
      <div className={styles.heart}>❤️</div>
    </div>
  )
}

function BuildingScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.dadi}>👵</div>
      <div className={styles.monkey}>🐒</div>
      <div className={styles.iceHouse}>🏠</div>
      <div className={styles.iceCube}>🧊</div>
      <div className={styles.iceCube2}>🧊</div>
      <div className={styles.construction}>🔨</div>
    </div>
  )
}

function RangoliScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.iceHouse}>🏠</div>
      <div className={styles.rangoli}>🌸</div>
      <div className={styles.dadi}>👵</div>
      <div className={styles.sparkle}>✨</div>
    </div>
  )
}

function CleaningScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.monkey}>🐒</div>
      <div className={styles.iceHouse}>🏠</div>
      <div className={styles.clean}>🧹</div>
      <div className={styles.shine}>✨</div>
    </div>
  )
}

function PraiseScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.dadi}>👵</div>
      <div className={styles.monkey}>🐒</div>
      <div className={styles.iceHouse}>🏠</div>
      <div className={styles.star}>⭐</div>
      <div className={styles.heart}>❤️</div>
    </div>
  )
}

function EndingScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.iceHouse}>🏠</div>
      <div className={styles.dadi}>👵</div>
      <div className={styles.monkey}>🐒</div>
      <div className={styles.drink}>🥤</div>
      <div className={styles.happy}>😊</div>
      <div className={styles.sunset}>🌅</div>
    </div>
  )
}
