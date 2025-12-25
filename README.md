# 🌍 Universal Translator

A powerful multi-modal translation application built with Next.js, featuring text, voice, and real-time conversation translation with support for 100+ languages.

![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![React](https://img.shields.io/badge/React-19-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### Core Translation Modes
- 📝 **Text Translation** - Type or paste text with support for 5000 characters
- 🎤 **Voice Translation** - Real-time voice recognition and translation
- 💬 **Conversation Mode** - Two-way real-time translation for face-to-face conversations

### Advanced Features
- 📷 **Camera Translation** - OCR for extracting and translating text from images
- 📄 **Document Translation** - Upload and translate PDF, DOCX, and TXT files
- 📚 **Phrasebook** - 150+ common phrases organized by category
- 💾 **Offline Mode** - Download language packs for offline use
- 🌐 **Browser Extension** - Translate any webpage (coming soon)
- 📜 **Translation History** - Save and manage your translation history

### Language Support
- 🌏 **100+ Languages** including English, Spanish, French, German, Chinese, Japanese, Arabic, Hindi, Tamil, Telugu, Kannada, Malayalam, and more
- 🔍 **Auto-detect** source language
- ⭐ **Favorite Languages** for quick access
- 🔊 **Text-to-Speech** for pronunciation

## 🎨 Design

Modern dark theme with glassmorphism effects, featuring:
- Deep dark navy gradient background with animated color orbs
- Responsive design optimized for all devices
- Smooth animations and transitions
- Intuitive navigation with dropdown menus

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/CGunasekaran/Universal-Translator.git
cd Universal-Translator

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### Build for Production

```bash
npm run build
npm start
```

## 🛠️ Technology Stack

- **Framework:** Next.js 16.1.1 with Turbopack
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom glassmorphism
- **Translation APIs:** 
  - Google Translate (primary)
  - LibreTranslate (fallback)
  - MyMemory Translation API (fallback)
- **Browser APIs:** 
  - Speech Recognition API
  - Text-to-Speech API
- **Icons:** Lucide React
- **Notifications:** React Hot Toast

## 📁 Project Structure

```
universal-translator/
├── app/                    # Next.js app directory
│   ├── api/               # API routes for translation services
│   ├── camera/            # Camera translation page
│   ├── conversation/      # Conversation mode page
│   ├── documents/         # Document translation page
│   ├── extension/         # Browser extension info page
│   ├── history/           # Translation history page
│   ├── offline/           # Offline mode page
│   ├── phrasebook/        # Phrasebook page
│   ├── text-translator/   # Text translation page
│   └── voice-translator/  # Voice translation page
├── components/            # React components
├── data/                  # Static data (languages, phrases)
├── lib/                   # Utility functions and services
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## 🤝 Contributing

This repository is maintained by [Gunasekaran](https://gunasekaran-portfolio.vercel.app/). 

For any questions or suggestions, please open an issue.

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Gunasekaran**
- Portfolio: [https://gunasekaran-portfolio.vercel.app/](https://gunasekaran-portfolio.vercel.app/)
- GitHub: [@CGunasekaran](https://github.com/CGunasekaran)

## 🙏 Acknowledgments

- Translation services powered by Google Translate, LibreTranslate, and MyMemory
- Icons by Lucide React
- Built with Next.js and Vercel

---

**© 2025 Gunasekaran. All rights reserved.**
