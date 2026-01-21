import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('/api/jokes')
    .then((response) => {
      setJokes(response.data)
    })
    .catch((error) => {
      console.log(error)
    })
  })

  return (
    <>
      <>Chai Aur full Stack </>
      <p>JOKES : {jokes.length} </p>

      {
        jokes.map((jokes,index) => (
          <dev key= {jokes.id}>
            <h3>{jokes.tittle}</h3>
            <p>{jokes.content}</p>
          </dev>
        ))
      }

    </>
  )
}

export default App
