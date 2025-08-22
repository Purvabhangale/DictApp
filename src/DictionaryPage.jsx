import React, { useState } from 'react'
import { Search } from 'lucide-react'
import { GoogleGenAI } from "@google/genai"
import FadeLoader from "react-spinners/FadeLoader"
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import "/src/App.css";





const DictionaryPage = () => {
  const [word, setWord] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)

  const changeBgColor = () => {
    let inputBox = document.querySelector(".inputBox")
    inputBox.style.borderColor = "#9333ea"
  }

  const resetColor = () => {
    let inputBox = document.querySelector(".inputBox")
    inputBox.style.borderColor = "#374151"
  }

  const ai = new GoogleGenAI({
    apiKey: "AIzaSyDEVLAjw8dn3_OtGhY7YMhWS-KEQmb260M"
  })

  async function getResult() {
    setLoading(true)
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Considered you are a dictionary AI. we will give to a word and you need to Give all the dictionary details in good form 
      including examples also, Meanings, Definitions, Synonyms , Phonetics etc The Word is ${word}`,
    })
    setResult(response.text)
    setLoading(false)
  }

  return (
    <>
      <div className="searchContainer">
        <div className="inputBox">
          <Search color='gray' className='searchIcon' />
          <input
            onKeyUp={(e) => {
              if (e.key === "Enter") {
                getResult()
              }
            }}
            onChange={(e) => setWord(e.target.value)}
            value={word}
            type="text"
            onBlur={resetColor}
            onFocus={changeBgColor}
            placeholder='Search a word...'
          />
        </div>
      </div>

      <div className="resultContainer">
        <Markdown remarkPlugins={[remarkGfm]}>{result}</Markdown>
        {loading && <FadeLoader color="#9333ea" className='loader' />}
      </div>
    </>
  )
}

export default DictionaryPage

