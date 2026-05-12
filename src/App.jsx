import { useCallback, useEffect, useRef, useState } from 'react'

function App() {
  const [length, setLength] = useState(15)
  const [numbers, setNumbers] = useState(false)
  const [characters, setCharacters] = useState(false)
  const [password, setPassword] = useState("");

  const generatePassword = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHOJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numbers) str += "1234567890";
    if(characters) str += "~!@#$%^&*()`"

    for (let i = 1; i < length; i++){
      let char = Math.floor(Math.random()*str.length + 1);
      pass += str.charAt(char)
    }

    setPassword(pass)

  },[length, numbers, characters, setPassword]
)

useEffect(()=>{
  generatePassword();
},[length, numbers, characters, generatePassword]
)

const passRef = useRef(null);

const copyPassword = useCallback(()=>{
  passRef.current?.select()
  passRef.current?.setSelectionRange(0,18)
  window.navigator.clipboard.writeText(password.slice(0, 18))
},[password]
)

  return (
    <>
      <div className='min-h-screen flex flex-col font-sans items-center'>
        <h1 className='text-center p-5 text-4xl text-purple-600 font-bold'>Password Generator</h1>
        <div className='flex bg-violet-300 rounded-xl w-1/2 p-8 flex-col'>
          <div className='flex flex-row'>
            <input type="text" value={password} readOnly className='bg-gray-100 rounded-l-sm px-5 py-2 w-2/3 text-lg outline-0'
            ref={passRef}/>
            <button onClick={copyPassword}
            className='bg-purple-600 px-6 text-lg text-white rounded-r-sm space-x-4'>Copy</button>
          </div>
          <div className='flex pt-8 gap-2 text-gray-500 font-bold'>
            <input type="range" min={7} max={100} value={length} className='w-48 accent-purple-600 cursor-pointer' 
            onChange={(e)=>{setLength(e.target.value)}}/>
            <label>Length: {length}</label>
          </div>
          <div className='flex pt-8 gap-2 text-purple-600  font-bold text-lg'>
            <input type="checkbox" id="numberInput" defaultChecked={numbers}
            onChange={()=>{setNumbers((prev)=>!prev)}} />
            <label>Include Numbers</label>
          </div>
          <div className='flex pt-8 gap-2 text-purple-600  font-bold text-lg'>
            <input type="checkbox" id="charInput" defaultChecked={characters} 
            onChange={()=>{setCharacters((prev)=>!prev)}}/>
            <label>Include Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
