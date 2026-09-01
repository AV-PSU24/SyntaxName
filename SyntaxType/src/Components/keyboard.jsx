const backTickRow = ['1','2','3','4','5','6','7','8','9','0','-','=']
const qRow = ['q','w','e','r','t','y','u','i','o','p','[',']']
const capsRow = ['a','s','d','f','g','h','j','k','l',';',"'"]
const shiftRow = ['z','x','c','v','b','n','m',',','.','/']

const bottomRow = [
    {Key: 'Ctrl', w: 'w-24'},
    {Key: 'Alt', w: 'w-24'},
    {Key: 'Space', w: 'w-110'},
    {Key: 'Alt', w: 'w-24'},
    {Key: 'Ctrl', w: 'w-24'}
]

const frontKeys = [
    {Key: '`', w: 'w-12'},
    {Key: 'Tab', w: 'w-24'},
    {Key: 'CapsLock', w: 'w-29'},
    {Key: 'Shift', w: 'w-36'}
]

const endKeys = [
    {Key: 'Backspace', w: 'w-32'},
    {Key: '|', w: 'w-20'},
    {Key: 'Return', w: 'w-29'},
    {Key: 'Shift', w: 'w-36'}
]

const keyValues = {
  // reverse mapping: e.code -> visible key
  Backquote: '`',
  Digit1: '1',
  Digit2: '2',
  Digit3: '3',
  Digit4: '4',
  Digit5: '5',
  Digit6: '6',
  Digit7: '7',
  Digit8: '8',
  Digit9: '9',
  Digit0: '0',
  Minus: '-',
  Equal: '=',

  KeyQ: 'q',
  KeyW: 'w',
  KeyE: 'e',
  KeyR: 'r',
  KeyT: 't',
  KeyY: 'y',
  KeyU: 'u',
  KeyI: 'i',
  KeyO: 'o',
  KeyP: 'p',
  BracketLeft: '[',
  BracketRight: ']',

  KeyA: 'a',
  KeyS: 's',
  KeyD: 'd',
  KeyF: 'f',
  KeyG: 'g',
  KeyH: 'h',
  KeyJ: 'j',
  KeyK: 'k',
  KeyL: 'l',
  Semicolon: ';',
  Quote: "'",

  KeyZ: 'z',
  KeyX: 'x',
  KeyC: 'c',
  KeyV: 'v',
  KeyB: 'b',
  KeyN: 'n',
  KeyM: 'm',
  Comma: ',',
  Period: '.',
  Slash: '/',

  Tab: 'Tab',
  CapsLock: 'CapsLock',
  ShiftLeft: 'Shift',
  ShiftRight: 'Shift',
  ControlLeft: 'Ctrl',
  ControlRight: 'Ctlr',
  AltLeft: 'Alt',
  AltRight: 'Alt',
  Space: 'Space',
  Backspace: 'Backspace',
  Enter: 'Return',
  Backslash: '|',
  Escape: 'Esc',
  Delete: 'Delete'
}

const formatRows = [backTickRow,qRow,capsRow,shiftRow]

export default function keyboard({keyDisplay}){
    const up = 'bg-neutral-600'
    const down = 'bg-neutral-800'

    return (
        <div className='flex flex-col items-start gap-3'>
           {formatRows.map((row, rowI) => {
            return <div key={row} className='flex items-center gap-2'>
                <button key={frontKeys[rowI].Key} className={`${frontKeys[rowI].w} h-12 rounded border-1 border-[#CFCFCF] ${frontKeys[rowI].Key === keyValues[keyDisplay.code] ? down : up}`}>{frontKeys[rowI].Key}</button>
                {row.map((k) => {
                    return <button key={k} className={`w-12 h-12 rounded border-1 border-[#CFCFCF] ${k === keyValues[keyDisplay.code] ? down : up}`}>{k}</button>
                })}
                <button key={endKeys[rowI].Key} className={`${endKeys[rowI].w} h-12 rounded border-1 border-[#CFCFCF] ${endKeys[rowI].Key === keyValues[keyDisplay.code] ? down : up}`}>{endKeys[rowI].Key}</button>
            </div>
           })}
           <div className='flex items-center gap-2'>
            {bottomRow.map((key,rowI) => {
                return <button key={key} className={`${bottomRow[rowI].w} h-12 rounded border-1 border-[#CFCFCF] ${bottomRow[rowI].keyVal === keyValues[keyDisplay.code] ? down : up}`}>{bottomRow[rowI].Key}</button>
            })}
           </div>
        </div>
    )
}