import { useState, useCallback, useEffect } from "react";

function App() {
  const [length, setlength] = useState(8);
  const [number, setnumber] = useState(false);
  const [char, setchar] = useState(false);
  const [Password, setPassword] = useState("");
  const [copied, setcopied] = useState(false);

  const PasswordGen = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (number) str += "0123456789";
    if (char) str += "{}$#%@!_|/?~";

    for (let i = 0; i < length; i++) {
      let charector = Math.floor(Math.random() * str.length + 1);

      pass += str.charAt(charector);
    }

    setPassword(pass);
  }, [length, number, char, setPassword]);

  useEffect(() => {
    setcopied(false);
    PasswordGen();
  }, [length, number, char, PasswordGen]);

  const copyInputPass = () => {
    console.log(Password);

    navigator.clipboard.writeText(Password);
    setcopied(true);
  };
  return (
    <>
      <div className="w-full max-w-3xl mx-auto shadow-md rounded-lg px-9 py-9 text-orange-500 bg-gray-700 mt-9">
        <div className="flex gap-2 shadow rounded-lg overflow-hidden mx-4">
          <input
            type="text"
            value={Password}
            className="outline-none w-full p-5 rounded-md"
            readOnly
            placeholder="Password"
          />

          <button
            onClick={copyInputPass}
            className="bg-blue-700 p-4 text-center text-white text-2xl rounded-lg"
          >
            {copied ? "copied" : "copy"}
          </button>
        </div>

        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={4}
              max={50}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setlength(e.target.value);
              }}
            />
            <label className="text-2xl"> Lenght: {length}</label>

            <input
              type="checkbox"
              onChange={() => {
                setnumber((n) => !n);
              }}
              defaultChecked={number}
              id="numbrinput"
              className="cursor-pointer w-9"
            />

            <label htmlFor="numberinput" className="text-2xl">
              Number
            </label>

            <input
              type="checkbox"
              onChange={() => {
                setchar((n) => !n);
              }}
              defaultChecked={number}
              id="charinput"
              className="cursor-pointer w-9"
            />

            <label htmlFor="charinput" className="text-2xl">
              charector
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
