import { useState } from 'react'
import Card from './components/card.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    username: "Satish",
    age: 21
  }

 let newArr = [1, 2, 3]

  return (
    <>
      <h1 className="text-5xl font-bold underline text-white p-8 bg-gray-800 rounded-xl">Hello world!</h1>
      <Card username="Himanshu" someObj={myObj} newArr={newArr}/>
      <Card username="HelloWorld"/>
    </>
  )
}

export default App
