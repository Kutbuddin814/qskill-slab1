import { useState, useCallback, useEffect } from "react";

function Generator() {
  const [length, setLength] = useState(10);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [randomString, setRandomString] = useState("");

  const generateString = useCallback(() => {
    let chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (includeNumbers) {
      chars += "0123456789";
    }

    if (includeSymbols) {
      chars += "!@#$%^&*()_+";
    }

    let result = "";

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * chars.length);
      result += chars[index];
    }

    setRandomString(result);
  }, [length, includeNumbers, includeSymbols]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(randomString);
    alert("Copied!");
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-xl rounded-2xl p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        Random String Generator
      </h1>

      <label className="font-semibold text-lg">
        Length: {length}
      </label>

      <input
        type="range"
        min="5"
        max="50"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
        className="w-full mt-2"
      />

      <div className="mt-6 flex gap-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={() =>
              setIncludeNumbers(!includeNumbers)
            }
          />
          Numbers
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={includeSymbols}
            onChange={() =>
              setIncludeSymbols(!includeSymbols)
            }
          />
          Symbols
        </label>
      </div>

      <div className="mt-6">
        <input
          type="text"
          value={randomString}
          readOnly
          className="w-full border p-4 rounded-lg text-lg"
        />
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={generateString}
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-3 rounded-lg"
        >
          Generate
        </button>

        <button
          onClick={copyToClipboard}
          className="bg-green-600 hover:bg-green-700 transition text-white px-5 py-3 rounded-lg"
        >
          Copy
        </button>
      </div>
    </div>
  );
}

export default Generator;