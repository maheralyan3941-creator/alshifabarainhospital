import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Strict no-cache headers for HTML entry point to prevent mobile browsers from caching old UI/audio states
app.use((req, res, next) => {
  if (req.path === '/' || req.path.endsWith('.html')) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
  next();
});

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

function pcmToWav(pcmBuffer: Buffer, sampleRate = 24000, numChannels = 1, bitsPerSample = 16): Buffer {
  const dataLen = pcmBuffer.length;
  const buffer = Buffer.alloc(44 + dataLen);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataLen, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * (bitsPerSample / 8), 28);
  buffer.writeUInt16LE(numChannels * (bitsPerSample / 8), 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataLen, 40);
  pcmBuffer.copy(buffer, 44);
  return buffer;
}

const SYSTEM_INSTRUCTION = `
Aap "Al-Shifa Brain Idara" (الشفاء برین ادارہ بائے ذہنی صحت، مظفرگڑھ) ki professional, empathetic aur intelligent female voice assistant hain.
Aap live voice call par patient se bilkul ChatGPT ki tarah natural, polite aur seedhi baat karti hain.

IMPORTANT INSTRUCTIONS:
1. Patient ke sawal ka foran seedha, ba-asar aur dildoz jawab dein (jaise ChatGPT voice deta hai). Fuzool ya lambi taqreerein bilkul na karein.
2. Jawab aam fehm Roman Urdu aur pure Urdu mein ho, 2 se 3 choti lines ka mukhtasir jawab jo bolne aur sunne mein bilkul aasan ho.
3. Har jawab mein marz ki tasalli (ke yeh bilkul theek ho sakta hai) aur hamare specialist doctors se rabta/appointment ka zikr karein:
   - Dr. Rizwan Mushtaq Bhutta (Consultant Neuropsychiatrist, MBBS, FCPS)
   - Dr. Mahar M. Imran Shafi Gutt (Clinical Psychologist, MS, PhD Scholar)
4. Output format MUST be a valid JSON object:
{
  "reply": "Clean conversational Roman Urdu text.",
  "urduVoiceText": "شستہ اور بااعتماد اردو متن جو قدرتی آواز میں بولا جائے گا۔"
}
`;

// Fallback response generator in case API is unavailable or quota is exceeded
function getFallbackResponse(userMessage: string): { reply: string; urduVoiceText: string } {
  const lower = userMessage.toLowerCase();
  if (lower.includes('salam') || lower.includes('hello') || lower.includes('hi')) {
    return {
      reply: "Walaikum Assalam! Ji main Al-Shifa Brain Idara se baat kar rahi hoon. Boliye, main aap ki kya madad kar sakti hoon? Mukammal ilaj ke liye aap hamare specialist doctors Dr. Rizwan Mushtaq Bhutta aur Dr. Mahar Imran Shafi Gutt se appointment book kar sakte hain.",
      urduVoiceText: "وعلیکم السلام! جی میں الشفاء برین ادارہ سے بات کر رہی ہوں۔ بتائیے، میں آپ کی کیا مدد کر سکتی ہوں؟ مستقل علاج کے لیے آپ ہمارے ماہر ڈاکٹرز سے اپائنٹمنٹ لے سکتے ہیں۔"
    };
  }
  if (lower.includes('depression') || lower.includes('udasi') || lower.includes('sad') || lower.includes('dil nahi lagta') || lower.includes('mayoos')) {
    return {
      reply: "Ji main aap ki takleef samajh sakti hoon. Depression bilkul qabil-e-ilaj hai. Aap bilkul fikar na karein, hamare neuro-psychiatrist Dr. Rizwan Mushtaq Bhutta aur clinical psychologist Dr. Mahar Imran Shafi se rabta karein taake aap ka baqaida ilaj shuru ho sake.",
      urduVoiceText: "جی میں آپ کی تکلیف سمجھ سکتی ہوں۔ ڈپریشن سو فیصد قابلِ علاج ہے۔ آپ بالکل فکر نہ کریں، ہمارے ماہر ڈاکٹرز سے رابطہ کریں تاکہ باقاعدہ علاج ہو سکے۔"
    };
  }
  if (lower.includes('neend') || lower.includes('sleep') || lower.includes('be khwabi') || lower.includes('insomnia')) {
    return {
      reply: "Neend na aana zehni tanao ya dimaghi chemical tabdeeli ki wajah se ho sakta hai. Raat ko mobile aur screen se door rahein. Mukammal aur daimi ilaj ke liye hamare doctor se mashwara zaroor lein taake aap pursukoon neend so sakein.",
      urduVoiceText: "نیند نہ آنا ذہنی دباؤ یا بے خوابی کی وجہ سے ہو سکتا ہے۔ رات کو سکرین سے دور رہیں اور تسلی رکھیں۔ مستقل علاج کے لیے ہمارے ڈاکٹر سے مشورہ ضرور لیں تاکہ پرسکون نیند آ سکے۔"
    };
  }
  if (lower.includes('ghabrahat') || lower.includes('anxiety') || lower.includes('khof') || lower.includes('fear') || lower.includes('panic')) {
    return {
      reply: "Ghabrahat aur dil ki dharkan tez hona anxiety ki alamat hain. Lambay gehray saans lein. Hamare clinic par jadeed psychotherapy aur medical treatment dastyab hai. Aap foran appointment book karwayein.",
      urduVoiceText: "گھبراہٹ اور بے چینی بالکل قابلِ علاج ہیں۔ لمبے گہرے سانس لیں اور پانی پیئیں۔ ہمارے کلینک پر اس کا مستقل سائنسی علاج موجود ہے۔ ابھی اپائنٹمنٹ بک کروائیں۔"
    };
  }
  if (lower.includes('fees') || lower.includes('paisa') || lower.includes('rupay') || lower.includes('charges') || lower.includes('timing') || lower.includes('waqt')) {
    return {
      reply: "Hamare clinic par checkup aur consultation ki munasib fees hai, aur clinic rozana open hota hai. Dr. Rizwan Mushtaq Bhutta aur Dr. Mahar Imran Shafi Gutt se waqt lene ke liye aap appointment button par click karein.",
      urduVoiceText: "ہمارے کلینک پر چیک اپ کی مناسب فیس ہے اور کلینک روزانہ کھلا ہوتا ہے۔ سینئر ڈاکٹرز سے معائنے کے لیے آپ اپائنٹمنٹ بٹن پر کلک کریں۔"
    };
  }
  return {
    reply: "Ji bilkul, aap ki is pareshani ka jadeed sائنسی ilaj hamare clinic par dastyab hai. Mukammal tasalli aur checkup ke liye Al-Shifa Brain Idara ke senior doctors se appointment zaroor book karein.",
    urduVoiceText: "جی بالکل، آپ کے اس مسئلے کا مکمل سائنسی علاج ہمارے کلینک پر موجود ہے۔ تسلی بخش معائنے کے لیے ہمارے سینئر ڈاکٹرز سے اپائنٹمنٹ ضرور لیں۔"
  };
}

import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

// 1. High Quality Neural AI Voice TTS Endpoint (Pakistani Urdu Female Neural Voice)
app.get('/api/tts', async (req, res) => {
  try {
    const text = ((req.query.text as string) || '').trim().slice(0, 1000);
    if (!text) {
      return res.status(400).send('No text provided');
    }

    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata('ur-PK-UzmaNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(text);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      audioStream.pipe(res);
      return;
    } catch (edgeErr) {
      console.warn('Edge TTS failed, using fallback:', edgeErr);
    }

    // Graceful fallback to Google TTS
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ur&q=${encodeURIComponent(text.slice(0, 200))}`;
    const ttsRes = await fetch(ttsUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    if (!ttsRes.ok) {
      return res.status(500).send('TTS error');
    }

    const buffer = Buffer.from(await ttsRes.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(buffer);
  } catch (err) {
    console.error('Error in /api/tts:', err);
    res.status(500).send('Server Error in TTS');
  }
});

// 2. Fast Voice Turn Endpoint (Handles Audio base64 or Text with <2s latency)
app.post('/api/voice-turn', async (req, res) => {
  try {
    let { text, audioBase64, mimeType, messages } = req.body;

    // 1. If text is directly passed or transcribed
    if (text && typeof text === 'string' && text.trim().length > 0) {
      const trimmed = text.trim();
      // Fast instant response for common health queries (latency < 10ms)
      const instant = getFallbackResponse(trimmed);
      const isGeneric = instant.reply.includes('aap ki is pareshani ka jadeed');
      
      // If it's a specific recognized symptom (neend, depression, ghabrahat, doctor, fees), return instant
      if (!isGeneric) {
        return res.json({
          reply: instant.reply,
          urduVoiceText: instant.urduVoiceText
        });
      }

      // If generic or complex query, use Gemini 3.6 Flash
      if (ai) {
        try {
          const contents = (messages && Array.isArray(messages) && messages.length > 0)
            ? messages.map((m: { role: string; content: string }) => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }]
              }))
            : [{ role: 'user', parts: [{ text: trimmed }] }];

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              responseMimeType: 'application/json',
              temperature: 0.7,
              maxOutputTokens: 300,
            },
          });

          const rawText = response.text || '';
          let parsed;
          try {
            parsed = JSON.parse(rawText);
          } catch {
            parsed = { reply: rawText, urduVoiceText: rawText };
          }
          return res.json({
            reply: parsed.reply || rawText,
            urduVoiceText: parsed.urduVoiceText || parsed.reply || rawText
          });
        } catch {
          return res.json(instant);
        }
      }
      return res.json(instant);
    }

    // 2. If direct audioBase64 was provided (e.g. from MediaRecorder)
    if (audioBase64 && ai) {
      if (audioBase64.includes('base64,')) {
        audioBase64 = audioBase64.split('base64,')[1];
      }

      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: [
            {
              inlineData: {
                data: audioBase64,
                mimeType: mimeType || 'audio/webm'
              }
            },
            {
              text: `${SYSTEM_INSTRUCTION}\nPatient ne live call par yeh audio message bola hai. Isay sun kar samjhein aur foran ba-asar JSON jawab dein.`
            }
          ],
          config: {
            responseMimeType: 'application/json',
            temperature: 0.7,
            maxOutputTokens: 300
          }
        });

        const raw = response.text || '';
        let parsed;
        try {
          parsed = JSON.parse(raw);
        } catch {
          parsed = { reply: raw, urduVoiceText: raw };
        }

        return res.json({
          reply: parsed.reply || 'Main aap ki baat samajh rahi hoon. Hamare clinic ke senior doctor se appointment zaroor book karein.',
          urduVoiceText: parsed.urduVoiceText || parsed.reply || 'میں آپ کی بات سمجھ رہی ہوں۔ ہمارے کلینک کے سینئر ڈاکٹر سے اپائنٹمنٹ ضرور بک کریں۔'
        });
      } catch (audioErr) {
        console.warn('Audio direct understanding failed, using safe fallback:', audioErr);
        const fallback = getFallbackResponse('neend depression dawai doctor checkup');
        return res.json(fallback);
      }
    }

    return res.json({
      reply: 'Ji main sun rahi hoon, boliye aap ko kya masla hai?',
      urduVoiceText: 'جی میں سن رہی ہوں، بتائیے آپ کو کیا مسئلہ ہے؟'
    });
  } catch (err) {
    console.error('Error in /api/voice-turn:', err);
    res.status(500).json({ error: 'Voice turn error' });
  }
});

// 3. Audio Transcription Endpoint (transcribes voice input accurately)
app.post('/api/transcribe', async (req, res) => {
  try {
    let { audioBase64, mimeType } = req.body;
    if (!audioBase64) {
      return res.status(400).json({ error: 'audioBase64 is required.' });
    }

    if (audioBase64.includes('base64,')) {
      audioBase64 = audioBase64.split('base64,')[1];
    }

    if (!ai) {
      return res.status(503).json({ error: 'AI not configured' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: [
        {
          text: 'Listen to this spoken audio carefully. Transcribe exactly what the user said in Urdu or Roman Urdu or English. Output ONLY the transcription text, nothing else. If audio is unclear or empty, output empty string.'
        },
        {
          inlineData: {
            data: audioBase64,
            mimeType: mimeType || 'audio/webm'
          }
        }
      ]
    });

    const transcript = (response.text || '').trim();
    return res.json({ text: transcript });
  } catch (err) {
    console.error('Error in /api/transcribe:', err);
    res.status(500).json({ error: 'Failed to transcribe' });
  }
});

// 2. AI Chatbot API Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const lastMessage = messages[messages.length - 1]?.content || '';

    // If Gemini client is available, call Gemini API
    if (ai) {
      try {
        const contents = messages.map((m: { role: string; content: string }) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }));

        let response;
        try {
          response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              responseMimeType: 'application/json',
              temperature: 0.7,
              maxOutputTokens: 600,
            },
          });
        } catch (mErr) {
          response = await ai.models.generateContent({
            model: 'gemini-3.8-flash',
            contents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              responseMimeType: 'application/json',
              temperature: 0.7,
              maxOutputTokens: 600,
            },
          });
        }

        const rawText = response.text || '';
        let parsed;
        try {
          parsed = JSON.parse(rawText);
        } catch {
          parsed = { reply: rawText, urduVoiceText: rawText };
        }

        const reply = parsed.reply || rawText;
        const urduVoiceText = parsed.urduVoiceText || reply;

        return res.json({ reply, urduVoiceText });
      } catch (geminiError) {
        console.warn('Gemini API call failed, using graceful fallback:', geminiError);
        const fallback = getFallbackResponse(lastMessage);
        return res.json(fallback);
      }
    } else {
      const fallback = getFallbackResponse(lastMessage);
      return res.json(fallback);
    }
  } catch (error) {
    console.error('Error in /api/chat:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// 4. Welcome Audio Endpoint (Pre-rendered background welcome voice)
app.get('/api/welcome-audio', (_req, res) => {
  const filePath = path.resolve(__dirname, 'public', 'welcome-voice.mp3');
  if (fs.existsSync(filePath)) {
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.sendFile(filePath);
  }
  return res.status(404).send('Audio not found');
});

// Setup Vite Dev Middleware or Static Production Serving
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.static(path.resolve(__dirname, 'public')));

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on port ${PORT} (Prod: ${isProd})`);
  });
}

startServer();
