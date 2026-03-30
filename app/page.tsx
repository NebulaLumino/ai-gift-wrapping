'use client';
import { useState } from 'react';

const SYSTEM_PROMPT = `You are an expert in gift wrapping and presentation design. Generate comprehensive gift wrapping guides that are bilingual (Chinese and English). For each guide provide: step-by-step wrapping instructions (in both Chinese and English side by side or clearly labeled), materials needed, creative embellishment ideas, ribbon/bow techniques, gift tag designs, eco-friendly alternatives, and occasion-specific tips. Include Chinese characters alongside English for key terms. Output as well-formatted markdown with clear bilingual sections.`;

export default function GiftWrappingPage() {
  const [giftType, setGiftType] = useState('');
  const [occasion, setOccasion] = useState('');
  const [style, setStyle] = useState('elegant');
  const [eco, setEco] = useState(false);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!giftType) { setError('Please enter the type of gift.'); return; }
    setLoading(true); setError(''); setOutput('');
    const prompt = `Create a bilingual (Chinese/English) gift wrapping guide:\n\nGift Type: ${giftType}\nOccasion: ${occasion || 'General'}\nStyle: ${style}\nEco-Friendly: ${eco ? 'Yes — prefer sustainable materials' : 'No preference'}\n\nProvide step-by-step instructions in both English and Chinese, with Chinese translations/alternatives for key terms, materials list, creative embellishments, ribbon techniques, and occasion-specific tips.`;
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt, systemPrompt: SYSTEM_PROMPT }) });
      const data = await res.json();
      setOutput(data.output || data.error || 'No response received.');
    } catch { setError('Failed to generate. Please try again.'); } finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 via-green-500 to-green-700 bg-clip-text text-transparent mb-2">🎁 AI Gift Wrapping</h1>
          <p className="text-gray-400 text-lg">Gift wrapping guide with bilingual Chinese/English instructions 手礼品包装指南</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Gift Type</label>
              <input value={giftType} onChange={e => setGiftType(e.target.value)} placeholder="Box, bottle, book, irregular shape..." className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Occasion 场合</label>
              <input value={occasion} onChange={e => setOccasion(e.target.value)} placeholder="Birthday, wedding, Chinese New Year, Christmas..." className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Style 风格</label>
              <select value={style} onChange={e => setStyle(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="elegant">Elegant 优雅</option>
                <option value="playful">Playful 活泼</option>
                <option value="minimal">Minimal 简约</option>
                <option value="luxurious">Luxurious 奢华</option>
                <option value="rustic">Rustic 乡村风</option>
              </select>
            </div>
            <div className="flex items-center pt-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={eco} onChange={e => setEco(e.target.checked)} className="w-5 h-5 rounded accent-green-500" />
                <span className="text-gray-300">🌿 Eco-Friendly 可持续包装</span>
              </label>
            </div>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-green-600 to-green-800 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity">
            {loading ? '生成中...' : '✨ Generate Bilingual Gift Wrapping Guide / 生成包装指南'}
          </button>
        </form>
        {output && (
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-green-300 mb-4">🎁 Gift Wrapping Guide 礼品包装指南</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
