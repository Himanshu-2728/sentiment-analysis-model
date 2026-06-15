import { use, useEffect, useState, useTransition } from "react";

import ConfidenceScore from "./confidenceScore";
import { VscLoading } from "react-icons/vsc";

export default function App() {

  const [result , setresult] = useState(false)
  const [output , setoutput] = useState(null)
  const [cf , setcf] = useState([])
  const [loading , setloading] = useState(false)
  const [first , setfirst] = useState(true)


    fetch("api/status")
    .then(r => r.json())
    .then(resp => {
      console.log(resp)
    })
    .catch(e => {
      alert("no backend")
    })

  function handleSubmit(e){
    e.preventDefault()
    const text = document.querySelector("input").value
    if(text === ""){
      alert("Enter something")
    }else{
      setloading(true)
      if(first){
        alert("Please wait, the first request may take longer")
        setfirst(false)
      }
      fetch(`api/predict?text=${text}`)
      .then(resp => resp.json())
      .then(r => {
        if(!r.error){
          const cf_scores = r.confidence_scores[0]
          console.log(cf_scores)
          setoutput(r.output)
          setcf(cf_scores)
          setloading(false)
          setresult(true)
          
        }else{
          alert(r.error)
        }
      })
      .then(() => {
        setloading(false)
        
      })
      .catch(e => alert(e))
      
    }
  }
  
  function handleClear(e){
    document.querySelector("input").value = ""
  }
  
  return (
    <>
      <h1 className="text-center mt-12 text-3xl sm:text-4xl md:text-5xl text-neutral-400 font-bold mx-auto w-[90%] sm:w-[70%] md:w-[40%] hover:scale-105 transition">
        Sentiment Analysis
      </h1>

      <div className="text-center mt-12 px-4">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row justify-center items-center gap-3"
        >
          <input
            type="text"
            className="bg-neutral-300 w-full sm:w-[50%] h-14 sm:h-16 p-4 text-black rounded-xl sm:rounded-l-xl sm:rounded-r-none focus:outline-none"
            placeholder="Enter your text here"
          />

          <div className="flex w-full sm:w-auto gap-2">
            <button
              type="submit"
              className="flex-1 sm:flex-none px-6 h-14 sm:h-16 bg-neutral-600 text-dimWhite font-bold rounded-xl sm:rounded-none hover:scale-105 transition"
            >
              {loading ? <VscLoading className="animate-spin mx-auto" /> : "Predict"}
            </button>

            <button
              onClick={handleClear}
              type="button"
              className="flex-1 sm:flex-none px-6 h-14 sm:h-16 bg-red-500 text-dimWhite font-bold rounded-xl sm:rounded-r-xl hover:scale-105 transition"
            >
              Clear
            </button>
          </div>
        </form>
      </div>

      {result && (
        <div id="confidence" className="mt-10 text-center px-4">
          <ConfidenceScore
            negative={cf[0]}
            neutral={cf[1]}
            positive={cf[2]}
          />
        </div>
      )}

      <footer className="mt-10 text-center text-sm text-neutral-500">
        <a
          href="https://github.com/Himanshu-2728/sentiment-analysis-model"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-neutral-300"
        >
          GitHub repo
        </a>
      </footer>
    </>
  );
}
