
//randomize number of components and randomize the number of internal components for each component using a func (later)

function randInternalComps (numInternalComp) {
  return 1+Math.floor(Math.random() * numInternalComp)
}

function randItem(arr) {
  const rand = Math.floor(Math.random() * arr.length)
  return arr[rand]
}

const compLayoutNames = [
  "div",
  "section",
  "main",
  "article",
]

function nestedStructure (count, indents=0) {
  const comp = randItem(compLayoutNames)
  const spacing = "  ".repeat(indents)

  return (
    count > 1 
    ? `${spacing}<${comp}>
${nestedStructure(count-1,indents+1)}
${spacing}</${comp}>`
    : `${spacing}<${comp}>
${spacing}</${comp}>`
  )
}

export default function jsStructure (numComp){
  //set range of components and nested components
  const randNumComp = 1+Math.floor(Math.random() * numComp)

  let template = ''
  for (let i = 0; i < randNumComp; i++){
    template += `${nestedStructure(randInternalComps(numComp))}\n`
  }

  return template.trim()
}