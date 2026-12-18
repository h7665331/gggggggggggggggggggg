// Vercel Serverless Function (Node.js) لحماية مفتاح Gemini API
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { prompt, subject } = req.body || {};
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in environment variables.' });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `أنت مساعد أكاديمي ذكي متخصص في مساعدة طلاب كلية التربية النوعية.
المادة الدراسية الحالية: ${subject || 'عام'}.
أجب باللغة العربية بشكل علمي مبسط ومنظم ومباشر على استفسار الطالب التالي:
${prompt}`
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'عذراً، لم أتمكن من توليد إجابة حالياً.';
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to connect to Gemini API', details: err.message });
  }
}
