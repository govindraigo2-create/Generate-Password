import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [length, setLength] = useState(8);
  const [password, setPassword] = useState('')
  const [copy, setCopy] = useState('')
  const [reset, setReset] = useState('')
  const [save, setSave] = useState([])


  const Handleinput = () => {
    if (password.trim() === '') return
    else if (save.length < 8) {
      setSave([...save, password])
      setPassword('')
    }
  }

  const Handlereset = () => {
    setPassword('')
  }

  const Handlecopy = () => {
    navigator.clipboard.writeText(password);
  }


  const GeneratePassword = () => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) {
      str += "0123456789";
    }

    if (charAllowed) {
      str += "!@#$%^&*";
    }

    for (let i = 0; i < length; i++) {
      let randomIndex = Math.floor(Math.random() * str.length);
      pass += str[randomIndex];
    }

    setPassword(pass);
  };


  useEffect(() => {
    GeneratePassword();
  }, [length, numberAllowed, charAllowed]);

  return (
    <>

      <div className="bg-[#06202B] text-white min-h-screen">
        <h1 className="text-center font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl p-6 md:p-10">
          🔐 Password Generator
        </h1>
        <header>
          <nav className="mt-[50px] flex flex-col items-center px-4">

            <input
              type="text"
              value={password}
              placeholder="Enter Your Name"
              className="w-full max-w-[900px] rounded-2xl bg-white p-3 text-blue-600 outline-none"
              onChange={(e) => setPassword(e.target.value)}
            />

            <br />
            <input type="range"
              min={4}
              max={40}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full max-w-[900px] rounded-2xl"
            />

            <br />

            <label className="flex w-full max-w-[900px] items-center">
              <input type="checkbox" className="mr-3 size-5"
                checked={numberAllowed}
                onChange={(e) => setNumberAllowed(e.target.checked)}
              />
              Number Allowed
            </label>

            <br />

            <label className="flex w-full max-w-[900px] items-center">
              <input type="checkbox" className="mr-3 size-5"
                checked={charAllowed}
                onChange={(e) => setCharAllowed(e.target.checked)}
              />
              Character Allowed
            </label>

            <br />

            <button className="w-full max-w-[500px] rounded-2xl bg-white p-3 text-blue-600 font-semibold"
              onClick={Handlecopy}
            >
              Copy Password
            </button>

            <br />

            <button className="w-full max-w-[500px] rounded-2xl bg-white p-3 text-blue-600 font-semibold"
              onClick={Handlereset}>
              Reset Password
            </button>

            <br />

            <button className="w-full max-w-[500px] rounded-2xl bg-white p-3 text-blue-600 font-semibold"
              onClick={Handleinput}
            >
              Save Password
            </button>


            {save.map((item, index) => (
              <h1
                key={index}
                className="bg-white text-blue-600 p-2 rounded-xl mt-4"
              >
                {item}
              </h1>
            ))}

          </nav>
        </header>
      </div>
    </>
  )
}

export default App