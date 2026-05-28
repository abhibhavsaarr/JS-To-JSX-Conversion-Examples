import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import CssCard from './components/CssCard.jsx';
import DateTime from './components/DateTime.jsx';
import Test from './components/Test.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    < >
    <CssCard/>
    <DateTime/>
    <Test/>
    </>
  )
}

export default App
