const express = require('express');
const router = express.Router();
// Menggunakan library baru yang support API Key AQ Anda
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

// Inisialisasi menggunakan SDK baru
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

let chatHistory = [];

router.get('/', (req, res) => {
    res.render('chat', {
        title: 'Chatbot AI',
        messages: chatHistory
    });
});

router.post('/send', async (req, res) => {
    try {
        const { message } = req.body;

        // Ambil respons langsung menggunakan model paling stabil
        const responseInstance = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: message,
        });
        
        const responseText = responseInstance.text;

        // Simpan ke history lokal untuk tampilan UI browser
        chatHistory.push({ role: 'user', text: message });
        chatHistory.push({ role: 'model', text: responseText });

        res.json({ success: true, message: responseText });
    } catch (err) {
        console.error('ERROR:', err.message);
        res.json({ success: false, message: 'Terjadi kesalahan: ' + err.message });
    }
});

router.post('/reset', (req, res) => {
    chatHistory = [];
    res.redirect('/chat');
});

module.exports = router;