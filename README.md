# 🧠 Quiz Master

> A modern, interactive quiz application built with React, Tailwind CSS, and Framer Motion. Test your knowledge with a sleek, animated interface!

![React](https://img.shields.io/badge/react-%2320232a.svg?style=flat&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/framer--motion-%230055FF.svg?style=flat&logo=framer&logoColor=white)

## ✨ Features

- **🎨 Modern UI/UX**: Glassmorphism design with a dynamic gradient background.
- **⚡ Smooth Animations**: Powered by `framer-motion` for seamless transitions between questions and results.
- **⏱️ Interactive Timer**: Visual countdown timer that changes color based on urgency.
- **✅ Immediate Feedback**: Instant visual cues (Green/Red) for correct and incorrect answers.
- **📊 Progress Tracking**: Real-time progress bar showing your journey through the quiz.
- **🏆 Score Summary**: Detailed result screen with performance-based messages.
- **🔄 Play Again**: Easily restart the quiz to improve your score.

## 🛠️ Tech Stack

- **Frontend Framework**: [React](https://reactjs.org/) (via Vite)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Screenshot
![image cannot loading !!](<Screenshot 2026-02-07 204302.png>)

## 🚀 Demo You can try **Quiz-App** live here: [![Deploy with Vercel](https://vercel.com/button)](https://quiz-app-zeta-eight-52.vercel.app/)

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1.  **Clone the repository** (or download usage):
    ```bash
    git clone https://github.com/your-username/quiz-master.git
    cd quiz-master
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the development server**:
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173`.

## 📂 Project Structure

```
src/
├── Components/
│   ├── Questions.jsx    # Handles question logic, feedback, and progress
│   ├── Result.jsx       # Displays final score and reset option
│   ├── Timer.jsx        # Animated countdown timer component
│   └── questions.json   # JSON data file containing quiz questions
├── App.jsx              # Main layout container with global providers
├── index.css            # Global styles and Tailwind imports
└── main.jsx             # Entry point
```

## 🧩 Customization

### Adding More Questions

1.  Open `src/Components/questions.json`.
2.  Add a new object to the array following this format:

    ```json
    {
      "question": "Your Question Here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "Option A"
    }
    ```

## Thanks !! ❤️



