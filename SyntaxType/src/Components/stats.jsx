function time(ms) {
    const totalSeconds = Math.floor(ms / 1000)
    const minT = Math.floor(totalSeconds / 60)
    const secT = totalSeconds % 60

    return secT === 0 ? { minT, secT, isValid: false } : { minT, secT, isValid: true }
}

function wpm(totalChars, timeObj) {
    if (!timeObj.isValid) return 'N/A'

    const mins = timeObj.minT + (timeObj.secT / 60)
    if (mins === 0) return '0.00'

    const numFiveCharWords = totalChars / 5
    return (numFiveCharWords / mins).toFixed(2)
}

function accuracy (totalChars,incorrectCnt,valid){
    console.log(`total chars: ${totalChars}`)
    return valid ? `${(((totalChars-incorrectCnt)/totalChars) * 100).toFixed(2)}%` : 'N/A'
}

function formatTime (time){
    //padding adds '0' to sec string if its a single digit
    return time.isValid ? `${time.minT}:${String(time.secT).padStart(2, '0')}` : 'N/A'
}



//children here is an object >> {statName: stat}
export default function stats ({children}) {
    const templateLen = children.promptLen
    const timeObj = time(children.time)
    const promptNum = children.prompt

    const curStats = {
        'Prompt#': promptNum <= 0 ? 'N/A' : promptNum,
        'WPM': wpm(templateLen, timeObj),
        'Accuracy': `${accuracy(templateLen,children.incorrectChars,timeObj.isValid)}`,
        'Time': formatTime(timeObj)
    } 

    const statsArr = Object.entries(curStats)

    return (
        <div className='flex items-center gap-8'>
            {statsArr.map((s) => <p key={s[0]}> {s[0]}: {s[1]}</p>)}
        </div>
    )
}