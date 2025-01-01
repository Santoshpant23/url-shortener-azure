import { useState } from "react";

export default function(){

        const [originalUrl, setOriginalUrl] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState("");

  const handleCopy = () => {
    if (shortenedUrl) {
      navigator.clipboard.writeText(shortenedUrl);
      alert("Shortened URL copied to clipboard!");
    }
  };

 async function handleShortFn(){
    if(originalUrl.length<4){
        alert("Give valid URL")
    } else{
     const response = await   fetch("http://localhost:3003/url", {
            method: "Post",
            headers: {
                "Content-type":"Application/json"
            },
            body: JSON.stringify({
                "link": originalUrl
            })
        })

        const data = await response.json();

        if(data.success){
            alert("Success");
            setShortenedUrl(data.url)
            setOriginalUrl("");
        } else{
            alert(data.message);
        }
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Shorten Your URL</h1>

      <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-6">
        <input
          type="text"
          placeholder="Enter your URL here..."
          className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
        />

        <button
          className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition duration-200 mb-4"
          onClick={handleShortFn}
        >
          Shorten URL
        </button>

        {shortenedUrl && (
          <div className="mt-4 text-center">
            <p className="text-gray-700 mb-2">Shortened URL:</p>
            <div className="flex items-center justify-center space-x-2">
              <a
                href={shortenedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline truncate"
              >
                {shortenedUrl}
              </a>
              <button
                onClick={handleCopy}
                className="bg-gray-200 text-gray-800 px-2 py-1 rounded-lg hover:bg-gray-300"
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
    )
}