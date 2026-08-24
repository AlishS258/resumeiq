# ResumeIQ 🚀

### AI-Powered Resume & Job Match Analyzer

ResumeIQ is an AI-powered web application that analyzes a resume against a specific job description and provides actionable insights to help candidates improve their chances of getting shortlisted.

## ✨ Features

* 📊 **ATS Score** — Evaluate how ATS-friendly your resume is.
* 🎯 **Job Match Score** — See how closely your resume matches the target job.
* 💪 **Strength Analysis** — Identify your strongest qualifications.
* ⚠️ **Missing Skills** — Discover skills required by the job that are missing from your resume.
* 🔑 **Keyword Recommendations** — Find important keywords to improve your resume.
* 🚀 **AI Improvements** — Get personalized suggestions for improving your resume.
* ⚡ **Real-Time AI Analysis** — Generate results using Google's Gemini API.
* 📱 **Responsive UI** — Works across desktop and mobile screens.

## 🛠️ Tech Stack

* **Next.js**
* **TypeScript**
* **Tailwind CSS**
* **React**
* **Google Gemini API**
* **Next.js API Routes**

## 🧠 How It Works

```text
Resume
   +
Job Description
   ↓
ResumeIQ API
   ↓
Google Gemini AI
   ↓
Resume Analysis
   ↓
ATS Score + Job Match + Skills + Keywords + Improvements
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/AlishS258/resumeiq.git
cd resumeiq
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your Gemini API key

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Never commit your `.env.local` file or expose your API key publicly.

### 4. Run the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## 📁 Project Structure

```text
resumeiq/
├── src/
│   └── app/
│       ├── api/
│       │   └── analyze/
│       │       └── route.ts
│       ├── page.tsx
│       └── layout.tsx
├── public/
├── .env.local
├── package.json
└── README.md
```

## 🔐 Environment Variables

| Variable         | Description           |
| ---------------- | --------------------- |
| `GEMINI_API_KEY` | Google Gemini API key |

## 🎯 Use Case

ResumeIQ is designed for:

* Job seekers
* Students and graduates
* Developers
* Freelancers
* Career changers
* Anyone preparing for a job application

## 🔮 Future Improvements

* 📄 PDF/DOCX resume upload
* 📥 Downloadable resume analysis reports
* ✍️ AI-powered resume rewriting
* 💼 LinkedIn profile analysis
* 📈 Resume version tracking
* 🤖 Agentic job application assistant
* 🔎 Job-board integration
* 📊 Personal career dashboard

## 👩‍💻 Author

**Alishba Azhar**

Built as part of an ongoing journey into **AI Development and Agentic AI**.

---

⭐ If you find ResumeIQ useful, consider giving the repository a star!
