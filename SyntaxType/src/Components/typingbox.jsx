import { useState, useRef, useEffect } from 'react'

export default function TypingBox ({templateString, newTemplate, newStatInfo, setKeyDisplay}) {
    const [typed, UpdateTyped] = useState("")
    const [promptNum, setPromptNum] = useState(1)
    const boxRef = useRef(null)
    const caretRef = useRef(null)
    const refTime = useRef(null)
    const refInc = useRef(0)

    //upon start: set typeBox div to focus
    useEffect(() => {
        boxRef.current.focus()   
    }, [])

    //set auto-scroll to center carot
    useEffect(() => {
        caretRef.current?.scrollIntoView({ block: 'center' })             
    }, [typed])

    useEffect(() => {
        refInc.current = 0
    },[templateString])

    useEffect(() => {
        if (typed.length >= templateString.length) {
            const t = refTime.current ? Date.now() - refTime.current : 0
            const incorrectChars = refInc.current
            //console.log(`prompt#: ${promptNum}`)
            //console.log(`incorrectCnt#: ${incorrectCnt}`)

            newStatInfo({ 
                prompt: promptNum, 
                promptLen:templateString.length, 
                incorrectChars: incorrectChars, 
                time: t 
            })

            refTime.current = null

            UpdateTyped('')
            setPromptNum(promptNum => promptNum+1)
            newTemplate()
        }
    }, [typed, templateString, newTemplate, newStatInfo])

    function keyHandler(e) {
        let newTyped = typed
        const key = e.key
        
        if (typed.length === 0){
            refTime.current = Date.now()
            console.log(refTime.current)
        }

        if (key === 'Backspace'){
            newTyped = typed.slice(0,-1)
        }
        else if (key === 'Tab'){
            e.preventDefault()  
            newTyped = typed + "  "
        }
        else if (key === 'Enter'){
            e.preventDefault()
            newTyped = typed + '\n'
        }
        else if (key.length === 1){
            if (key !== templateString[typed.length]){
            refInc.current += 1
            }

            newTyped = typed + key
        }

        return UpdateTyped(newTyped)
    }
     
    return (
        <div 
            ref={boxRef}
            tabIndex={0} 
            onKeyDown={(e) => {
                keyHandler(e)
                setKeyDisplay(e)
                console.log(`${e.key} down`)
            }} 
            onKeyUp={(e) => {
                setKeyDisplay(null)
                console.log(`${e.key} up`)
            }}
            className='relative w-200 h-100 rounded leading-tight bg-[#333333] border-2 border-[#CFCFCF]'
        >
            <pre className='absolute inset-0 overflow-auto scroll-auto p-3'>
                {templateString.split('').map((char,i) => {
                    let color = "text-neutral-500"

                    if (i < typed.length){
                        color = typed[i] === char ? 'text-white' : 'text-red-500'
                    }

                    let cursor = i === typed.length
                    let display = (char === '\n' && cursor) ? '↵\n' : char

                    return (
                    <span 
                        key={i} 
                        ref={cursor ? caretRef : null}
                        className={`${color} ${cursor ? 'border-b-2 border-white' : ''}`}
                    >
                        {display}
                    </span> 
                    )
                })}
            </pre>
        </div>
    )
}