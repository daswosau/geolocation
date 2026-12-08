import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { GeolocationCardAbstract } from './GeolocationCardAbstract'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <GeolocationCardAbstract></GeolocationCardAbstract>
    </>
  )
}

export default App
