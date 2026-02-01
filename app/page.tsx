"use client"

import { useState } from "react"

export default function Page() {
  const [activeTab, setActiveTab] = useState<"tts" | "stt" | "realtime">("tts")

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#2c3e50]">
      {/* Main Content Container */}
      <main className="mx-auto max-w-[46rem] px-6 py-12">
        {/* Header */}
        <header className="mb-12 border-b border-[#d4d4d4] pb-6">
          <div className="flex items-start justify-between mb-2">
            <h1 className="font-serif text-4xl font-normal text-[#1a1a1a] leading-tight">
              Moliyili{" "}
              <span className="text-xl text-[#5a6c7d] font-normal">(/mo-lee-YEE-lee/)</span>
            </h1>
            <span className="text-xs text-[#72777d] mt-2">powered by nasari</span>
          </div>
          <p className="text-base text-[#5a6c7d] italic">House of Knowledge</p>
        </header>

        {/* Introduction */}
        <section className="mb-16 leading-relaxed">
          <p className="mb-4 text-lg text-[#2c3e50]">
            <a
              href="https://en.wikipedia.org/wiki/Moliyili"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              Moliyili
            </a>{" "}
            was a pre-colonial center of learning in the{" "}
            <a
              href="https://en.wikipedia.org/wiki/Dagbon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              Kingdom of Dagbon
            </a>{" "}
            (present-day Northern Ghana), established in the 1720s. It served as a beacon of scholarship and knowledge
            preservation for generations.
          </p>
          <p className="text-lg text-[#2c3e50]">
            Today, we continue that legacy—conducting foundational research into NLP for local{" "}
            <a
              href="https://en.wikipedia.org/wiki/Languages_of_Africa#West_Africa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0645ad] hover:underline"
            >
              West African languages
            </a>
            . Our work encompasses quality data provision, digitization of these languages, creation of foundational
            models, and support for language technology advancement. We are dedicated to preserving and promoting
            underrepresented languages for future generations.
          </p>
        </section>

        {/* Foundational Models Section */}
        <section className="mb-16">
          <h2 className="mb-4 font-serif text-2xl font-normal text-[#1a1a1a] border-b border-[#d4d4d4] pb-2">
            Foundational Models
          </h2>
          <div className="leading-relaxed">
            <p className="mb-6 text-base text-[#2c3e50]">
              We are developing foundational language models tailored for West African languages—built from the ground
              up to understand the unique phonetic, tonal, and grammatical structures of these underrepresented
              languages.
            </p>

            {/* Wikipedia-style Tabs */}
            <div className="border border-[#c8ccd1] bg-[#f8f9fa]">
              {/* Tab Headers */}
              <div className="flex border-b border-[#c8ccd1]">
                <button
                  onClick={() => setActiveTab("tts")}
                  className={`px-4 py-2 text-sm transition-colors ${
                    activeTab === "tts"
                      ? "bg-white border-b-2 border-b-white -mb-px text-[#1a1a1a] font-medium"
                      : "bg-[#eaecf0] text-[#0645ad] hover:bg-[#e1e4e8]"
                  }`}
                >
                  Text-to-Speech
                </button>
                <button
                  onClick={() => setActiveTab("stt")}
                  className={`px-4 py-2 text-sm transition-colors ${
                    activeTab === "stt"
                      ? "bg-white border-b-2 border-b-white -mb-px text-[#1a1a1a] font-medium"
                      : "bg-[#eaecf0] text-[#0645ad] hover:bg-[#e1e4e8]"
                  }`}
                >
                  Speech-to-Text
                </button>
                <button
                  onClick={() => setActiveTab("realtime")}
                  className={`px-4 py-2 text-sm transition-colors ${
                    activeTab === "realtime"
                      ? "bg-white border-b-2 border-b-white -mb-px text-[#1a1a1a] font-medium"
                      : "bg-[#eaecf0] text-[#0645ad] hover:bg-[#e1e4e8]"
                  }`}
                >
                  Realtime Models
                </button>
              </div>

              {/* Tab Content */}
              <div className="bg-white p-6">
                {activeTab === "tts" && (
                  <div>
                    <div className="flex items-baseline gap-3 mb-3">
                      <h3 className="font-serif text-lg font-normal text-[#1a1a1a]">
                        <a
                          href="https://en.wikipedia.org/wiki/Speech_synthesis"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0645ad] hover:underline"
                        >
                          Text-to-Speech
                        </a>{" "}
                        (TTS)
                      </h3>
                      <span className="text-xs text-[#5a6c7d] bg-[#eaecee] px-2 py-0.5 rounded">Coming Soon</span>
                    </div>
                    <p className="text-base text-[#2c3e50] mb-4">
                      Natural voice synthesis for West African languages. Our TTS models are trained to capture the
                      tonal nuances, rhythmic patterns, and phonetic subtleties essential for authentic speech
                      generation in these languages.
                    </p>
                    <p className="text-sm text-[#5a6c7d] italic">
                      Development in progress. Contact us for early access opportunities.
                    </p>
                  </div>
                )}

                {activeTab === "stt" && (
                  <div>
                    <div className="flex items-baseline gap-3 mb-3">
                      <h3 className="font-serif text-lg font-normal text-[#1a1a1a]">
                        <a
                          href="https://en.wikipedia.org/wiki/Speech_recognition"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0645ad] hover:underline"
                        >
                          Speech-to-Text
                        </a>{" "}
                        (STT)
                      </h3>
                      <span className="text-xs text-[#5a6c7d] bg-[#eaecee] px-2 py-0.5 rounded">Coming Soon</span>
                    </div>
                    <p className="text-base text-[#2c3e50] mb-4">
                      Accurate transcription models designed for West African language speakers. Built to handle diverse
                      dialects, accents, and the acoustic characteristics unique to these linguistic communities.
                    </p>
                    <p className="text-sm text-[#5a6c7d] italic">
                      Development in progress. Contact us for early access opportunities.
                    </p>
                  </div>
                )}

                {activeTab === "realtime" && (
                  <div>
                    <div className="flex items-baseline gap-3 mb-3">
                      <h3 className="font-serif text-lg font-normal text-[#1a1a1a]">Realtime Foundational Models</h3>
                      <span className="text-xs text-[#5a6c7d] bg-[#eaecee] px-2 py-0.5 rounded">Coming Soon</span>
                    </div>
                    <p className="text-base text-[#2c3e50] mb-4">
                      Low-latency models optimized for real-time applications—enabling live translation, simultaneous
                      interpretation, and interactive voice interfaces for West African languages in production
                      environments.
                    </p>
                    <p className="text-sm text-[#5a6c7d] italic">
                      Development in progress. Contact us for early access opportunities.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* For Researchers Section */}
        <section className="mb-16">
          <h2 className="mb-4 font-serif text-2xl font-normal text-[#1a1a1a] border-b border-[#d4d4d4] pb-2">
            For Researchers
          </h2>
          <div className="leading-relaxed">
            <p className="mb-4 text-base text-[#2c3e50]">
              Access high-quality annotated datasets and foundational research specifically prepared for academic{" "}
              <a
                href="https://en.wikipedia.org/wiki/Natural_language_processing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0645ad] hover:underline"
              >
                NLP
              </a>{" "}
              and machine learning work on West African languages. Our collections include:
            </p>
            <ul className="mb-4 ml-6 list-disc space-y-2 text-base text-[#2c3e50]">
              <li>Parallel text corpora for translation studies</li>
              <li>Phonetically annotated speech recordings</li>
              <li>Morphologically tagged text collections</li>
              <li>Grammatical structure annotations</li>
            </ul>
            <p className="text-base text-[#2c3e50]">
              All resources are documented with comprehensive metadata and follow established linguistic annotation
              standards. Suitable for computational linguistics research, low-resource language studies, and
              cross-linguistic analysis.
            </p>
          </div>
        </section>

        {/* For Commercial Use Section */}
        <section className="mb-16">
          <h2 className="mb-4 font-serif text-2xl font-normal text-[#1a1a1a] border-b border-[#d4d4d4] pb-2">
            For Commercial Use
          </h2>
          <div className="leading-relaxed">
            <p className="mb-4 text-base text-[#2c3e50]">
              Licensed datasets and foundational language models available for integration into commercial language
              products and AI applications, including:
            </p>
            <ul className="mb-4 ml-6 list-disc space-y-2 text-base text-[#2c3e50]">
              <li>Voice assistant and speech recognition systems</li>
              <li>Machine translation platforms</li>
              <li>Language learning applications</li>
              <li>Content localization services</li>
            </ul>
            <p className="text-base text-[#2c3e50]">
              Our commercial resources come with flexible licensing options and ongoing support. We work with
              organizations to ensure proper implementation and optimal performance of West African language features in
              production environments.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="mb-16">
          <h2 className="mb-4 font-serif text-2xl font-normal text-[#1a1a1a] border-b border-[#d4d4d4] pb-2">
            Inquiries
          </h2>
          <div className="leading-relaxed">
            <p className="mb-4 text-base text-[#2c3e50]">
              For access to datasets, collaboration opportunities, or general inquiries about our work, please reach out
              to us.
            </p>
            <p className="mb-2 text-base">
              <span className="text-[#5a6c7d]">Email:</span>{" "}
              <a href="mailto:saabiqsaha@gmail.com" className="text-[#0645ad] hover:underline">
                saabiqsaha@gmail.com
              </a>
            </p>
            <p className="text-base">
              <span className="text-[#5a6c7d]">Contact:</span>{" "}
              <a
                href="https://www.linkedin.com/in/mohammed-saabiq-saha-abdulai-099b00257/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0645ad] hover:underline"
              >
                LinkedIn Profile
              </a>
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#d4d4d4] pt-8 text-center">
          <p className="text-sm text-[#5a6c7d]">Preserving and advancing West African languages through technology</p>
        </footer>
      </main>
    </div>
  )
}
