// src/app/page.tsx
import React from "react";
import Head from "next/head";

export const metadata = {
  title: "Flowbot-AI",
  description: "Automate repetitive tasks and send daily AI summaries to your team.",
};

export default function Home() {
  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>

      <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-700 text-white text-center p-8">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-extrabold mb-4">⚡ Flowbot-AI</h1>
          <p className="text-xl mb-8">
            Automate repetitive tasks and boost productivity with the power of AI.
            Daily summaries, smart reminders, and team updates — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#get-started"
              className="px-6 py-3 bg-white text-indigo-700 font-semibold rounded-2xl shadow-lg hover:scale-105 transition-transform"
            >
              Get Started
            </a>

            <a
              href="#learn-more"
              className="px-6 py-3 border border-white/30 text-white rounded-2xl hover:bg-white/5 transition-colors"
            >
              Learn More
            </a>
          </div>

          <div className="mt-12 text-left bg-white/5 p-6 rounded-2xl shadow-inner">
            <h2 className="text-2xl font-semibold mb-2">What this MVP does</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>Connects to your team apps (Slack / Notion / Email).</li>
              <li>Summarizes daily activity into a single clean update.</li>
              <li>Sends the summary automatically to your Slack channel.</li>
            </ul>
          </div>

          <footer className="mt-8 text-sm text-white/70">
            Built for founders — deploys in minutes. © Flowbot-AI
          </footer>
        </div>
      </main>
    </>
  );
}
