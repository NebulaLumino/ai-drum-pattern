'use client';

import { useState } from 'react';

export default function Home() {
  const [genre, setGenre] = useState('');
  const [tempo, setTempo] = useState('');
  const [moodFeel, setMoodFeel] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ genre, tempo, moodFeel }),
      });

      const data = await response.json();
      setOutput(data.output);
    } catch (error) {
      setOutput('Error generating content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-violet-400">Drum Pattern Generator</h1>
          <p className="text-gray-400">Generate professional drum patterns with notation and tips</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          <div>
            <label className="block text-sm font-medium mb-2 text-violet-300">Genre</label>
            <input
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              placeholder="e.g., House, Hip-Hop, Rock, DnB..."
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-violet-300">Tempo (BPM)</label>
            <input
              type="text"
              value={tempo}
              onChange={(e) => setTempo(e.target.value)}
              placeholder="e.g., 120, 85, 140..."
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-violet-300">Mood/Feel</label>
            <input
              type="text"
              value={moodFeel}
              onChange={(e) => setMoodFeel(e.target.value)}
              placeholder="e.g., Driving, Laid-back, Energetic, Dark..."
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            {loading ? 'Generating...' : 'Generate Drum Pattern'}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4 text-violet-300">Drum Pattern</h2>
            <pre className="whitespace-pre-wrap text-gray-300 font-mono text-sm">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
