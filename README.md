# 22-sonli Umumta'lim Maktabi - Rasmiy Veb-sayt

Bu loyiha **22-sonli Umumta'lim Maktabi**ning rasmiy veb-sayti hisoblanadi.

## 🌟 Xususiyatlar

- 🎨 Zamonaviy va chiroyli dizayn (dark blue theme)
- 🤖 **Groq AI Chatbot** – maktab haqidagi savollarga o'zbek tilida javob beradi
- 📱 Fully responsive (barcha qurilmalarda ishlaydi)
- ⚡ Tez yuklanadi (statik HTML/CSS/JS)
- 🎭 Smooth animatsiyalar va micro-interactions
- 📊 Animatsiyali statistika counter'lari
- 🖼️ Lightbox galereya
- 📰 Yangiliklar tasmasi (ticker)
- 📩 Aloqa forma

## 📁 Fayl tuzilmasi

```
├── index.html        # Asosiy sahifa
├── style.css         # Barcha CSS stillar
├── script.js         # JavaScript + Groq API chatbot
├── vercel.json       # Vercel deployment konfiguratsiya
├── README.md         # Hujjat
└── assets/
    ├── logo.png      # Maktab logotipi
    ├── building.png  # Maktab binosi rasmi
    ├── students.png  # O'quvchilar rasmi
    └── teachers.png  # O'qituvchilar rasmi
```

## 🚀 Ishga tushirish

### Mahalliy server

```bash
# npx serve orqali
npx serve -p 8080 .

# Yoki Python bilan
python -m http.server 8080
```

Keyin brauzerda `http://localhost:8080` ni oching.

## 🤖 AI Chatbot

Chatbot [Groq API](https://groq.com) va **LLaMA 3.3 70B** modeli asosida ishlaydi.

Maktab haqida savollarni o'zbek tilida so'rash mumkin:
- Qabul tartibi
- Dars jadvali  
- O'qituvchilar
- Maktab haqida umumiy ma'lumot

## 📞 Aloqa

- 📍 Toshkent viloyati, Yangiyo'l tumani
- 📞 +998 70 123 45 67
- 📧 maktab22@edu.uz

---
© 2026 22-sonli Umumta'lim Maktabi. Barcha huquqlar himoyalangan.
