"use client";

import { useState } from "react";

type Result = {
  potatoProbability: number;
  object: string;
  verdict: string;
  reasoning: string;
};

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  async function analyseImage() {
    if (!image) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/analyse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setResult(data);
    } catch (error) {
      console.error(error);
      alert("The potato scientists have malfunctioned 🥔💥");
    } finally {
      setLoading(false);
    }
  }

  function chooseImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
  
    if (!file) return;
  
    const reader = new FileReader();
  
    reader.onload = () => {
      setImage(reader.result as string);
      setResult(null);
    };
  
    reader.readAsDataURL(file);
  }


  function reset() {
    setImage(null);
    setResult(null);
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center px-6 py-16">
      <div className="w-full max-w-3xl text-center">

        {/* Header */}
        <div className="mb-12">
          <div className="text-7xl mb-6">🥔</div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight">
            IS THIS A POTATO?
          </h1>

          <p className="text-neutral-400 text-lg mt-4">
            Artificial intelligence has been wasted.
          </p>
        </div>

        {/* Upload */}
        {!result && (
          <>
            <label
              htmlFor="image-upload"
              className="block cursor-pointer"
            >
              <div className="border-2 border-dashed border-neutral-700 hover:border-white transition rounded-3xl p-12 bg-neutral-950 hover:bg-neutral-900">

                {image ? (
                  <img
                    src={image}
                    alt="Uploaded object"
                    className="mx-auto max-h-80 rounded-2xl object-contain"
                  />
                ) : (
                  <>
                    <div className="text-5xl mb-5">📸</div>

                    <h2 className="text-2xl font-bold">
                      CHOOSE AN OBJECT
                    </h2>

                    <p className="text-neutral-500 mt-2">
                      Upload literally anything.
                    </p>
                  </>
                )}

              </div>
            </label>

            <input
              id="image-upload"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={chooseImage}
            />

            {/* Analyse */}
            {image && (
              <button
                onClick={analyseImage}
                disabled={loading}
                className="mt-8 w-full rounded-2xl bg-white text-black py-5 text-xl font-black hover:bg-neutral-200 transition disabled:opacity-50"
              >
                {loading
                  ? "🔬 ANALYSING POTATO-INESS..."
                  : "🔬 ANALYSE OBJECT"}
              </button>
            )}
          </>
        )}

        {/* Result */}
        {result && (
          <div className="rounded-3xl border border-neutral-800 bg-neutral-950 p-8">

            <p className="text-neutral-500 uppercase tracking-widest text-sm">
              VERDICT
            </p>

            <h2 className="text-5xl font-black mt-3">
              {result.verdict}
            </h2>

            <div className="text-6xl font-black mt-6">
              {result.potatoProbability.toFixed(1)}%
            </div>

            <p className="text-neutral-500 mt-2">
              POTATO
            </p>

            {/* Potato bar */}
            <div className="mt-8 h-6 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-1000"
                style={{
                  width: `${result.potatoProbability}%`,
                }}
              />
            </div>

            {/* Object */}
            <div className="mt-8 text-left">
              <p className="text-neutral-500 text-sm uppercase">
                Actual object
              </p>

              <p className="text-2xl font-bold mt-1">
                {result.object}
              </p>
            </div>

            {/* Reasoning */}
            <div className="mt-8 text-left">
              <p className="text-neutral-500 text-sm uppercase">
                Scientific reasoning
              </p>

              <p className="text-lg text-neutral-300 mt-2 leading-relaxed">
                "{result.reasoning}"
              </p>
            </div>

            {/* Try again */}
            <button
              onClick={reset}
              className="mt-10 w-full rounded-2xl bg-white text-black py-5 text-lg font-black hover:bg-neutral-200 transition"
            >
              🥔 TRY ANOTHER OBJECT
            </button>

          </div>
        )}

        <p className="text-xs text-neutral-700 mt-12">
          Results are scientifically questionable.
        </p>

      </div>
    </main>
  );
}