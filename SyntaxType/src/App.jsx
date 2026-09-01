import { useState } from 'react'
import TypingBox from './Components/typingbox.jsx'
import Homebar from './Components/homebar.jsx'
import Stats from './Components/stats.jsx'
import Keyboard from './Components/keyboard.jsx'

import jsTemplate from './PromptTemplates/javascript.js'

function App() {
  const [template, setTemplate] = useState(jsTemplate(2))
  const [keyDisplay, setKeyDisplay] = useState(null)

  const [statInfo, setStatsinfo] = useState({
    prompt: 0,
    promptLen: 0,
    incorrectChars: 0,
    time: 0
  })

  function newTemplateHandler(){
    return setTemplate(jsTemplate(2))
  }

  return (
    <div className='flex flex-col items-center min-h-screen gap-4 p-8 bg-[#303030] text-[#CFCFCF]'>
      <Homebar />
      <TypingBox templateString={template} newTemplate={newTemplateHandler} newStatInfo={setStatsinfo} setKeyDisplay={setKeyDisplay}/>
      <Stats>
        {statInfo}
      </Stats>
      <Keyboard keyDisplay={keyDisplay}/>
    </div> 
  )
}

export default App
