import { Header } from "./components/Header"
import styles from "./app.module.css"
import { Tip } from "./components/Tip"
import { Letter } from "./components/Letter"
import { Input } from "./components/Input"
import { Button } from "./components/Button"
import { LettersUsed, type LettersUsedProps } from "./components/LettersUsed"
import { useState, useEffect } from "react"
import { WORDS, type Challenge } from "./utils/words"

export default function App() {
  const [letter, setLetter] = useState("")
  const [attempts, setAttempts] = useState(0)
  const [letterused, setLetterUsed] = useState<LettersUsedProps[]>([])
  const [challenge, setChallenge ] = useState<Challenge | null>(null)

  function HandleRestartGame(){
    alert("Reiniciar o jogo!")
  }

  function startGame() {
    const index = Math.floor(Math.random() * WORDS.length)
    const randomWord = WORDS[index]

    setChallenge(randomWord)

    setLetter("")
    setAttempts(0)
  }

  useEffect(() => {
    startGame()
  }, [])

  if(!challenge) {
    return 
  }

  return (
    <div className={styles.container}>
      <main>
        <Header current={attempts} max={10} onRestart={HandleRestartGame} />
        <Tip tip="Linguagem de programação dinâmica mais utilizadas" />

        <div className={styles.word}>
        {challenge.word.split("").map(() => (
            <Letter value="" />
          ))}
        </div>

        <h4>Palpite</h4>

        <div className={styles.guess}>
        <Input autoFocus maxLength={1} placeholder="?" />
        <Button title ="Confirmar" />
        </div>

        <LettersUsed data={letterused} />
      </main>
    </div>
  )
}