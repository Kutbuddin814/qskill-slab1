import { useState } from "react";
import axios from "axios";

function Translator() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);

  const translateText = async () => {
    if (!text.trim()) return;

    try {
      setLoading(true);

      const response = await axios.post(
        "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
        {
          from: "auto",
          to: language,
          text: text,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-host":
              "google-translate113.p.rapidapi.com",
            "x-rapidapi-key":
              import.meta.env.VITE_RAPIDAPI_KEY,
          },
        }
      );

      setTranslatedText(response.data.trans);
    } catch (error) {
      console.error(error);

      if (error.response?.status === 429) {
        alert("API rate limit reached. Please try later.");
      } else {
        alert("Translation failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  const copyText = () => {
    navigator.clipboard.writeText(translatedText);
    alert("Copied!");
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white shadow-xl rounded-2xl p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Language Translator
      </h1>

      <textarea
        rows="6"
        placeholder="Enter text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full border rounded-lg p-4"
      />

      <p className="mt-2 text-gray-500">
        Characters: {text.length}
      </p>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="border rounded-lg p-3 mt-4 w-full"
      >
        <option value="hi">Hindi</option>
        <option value="fr">French</option>
        <option value="de">German</option>
        <option value="es">Spanish</option>
        <option value="ar">Arabic</option>
        <option value="ja">Japanese</option>
      </select>

      <button
        onClick={translateText}
        className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg mt-4 w-full"
      >
        {loading ? "Translating..." : "Translate"}
      </button>

      {translatedText && (
        <div className="mt-8">
          <h2 className="font-bold text-xl mb-3">
            Translation
          </h2>

          <div className="border rounded-lg p-4 bg-gray-100">
            {translatedText}
          </div>

          <button
            onClick={copyText}
            className="bg-green-600 hover:bg-green-700 transition text-white px-5 py-3 rounded-lg mt-4"
          >
            Copy Translation
          </button>
        </div>
      )}
    </div>
  );
}

export default Translator;