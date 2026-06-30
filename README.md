# Gov_Schemes_bot 🏛️

A clean, modern, and lightweight full-stack chatbot designed to help low-income citizens easily understand Indian government welfare schemes, subsidies, and grants. The project features a dark-themed user interface built entirely with vanilla web technologies, backed by a Node.js server powered by the Google Gemini 2.5 Flash API.

---

## 🚀 Features

- **Dark-Themed Minimalist UI:** Styled with deep, neutral gray and white accents to provide an official, clean, and scannable interface.
- **Session-Only Memory:** Chat history stays live and active within your current chat session using native Gemini context tracking, allowing the bot to handle counter-questions cleanly.
- **Dynamic Suggestion Chips:** Clickable fast-access chips on the welcome screen to quickly guide users toward typical queries.
- **Vanilla Implementation:** Zero external frontend frameworks (No React, Vue, or Tailwind) for lightning-fast loading and easy customization.

---

## 📁 Repository Structure

```text
my-chatbot-project/
│
├── .gitignore           # Prevents security leaks (e.g., node_modules, .env)
├── README.md            # Project documentation
├── frontend/            # Client-side user interface
│   ├── index.html       # Structural layout and suggestion chips
│   ├── style.css        # Dark theme layout and animations
│   └── script.js        # DOM management and API pipeline
└── backend/             # Server-side environment
    ├── index.js         # Express server configured with Google GenAI
    ├── package.json     # Node dependencies configuration
    └── .env             # Private API key configuration (Local Only)
```

---

## 🛠️ Prerequisites

Before launching the project locally, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- A standard web browser (Chrome, Edge, Firefox)
- A free **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

---

## 🔧 Installation & Local Setup

Follow these steps to get your full-stack setup running locally on your computer:

### 1. Clone the Project

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Configure the Backend Server

Navigate into the backend directory, install its dependencies, and configure your secrets:

```bash
cd backend
npm install
```

Create a file named `.env` in the `backend/` folder and insert your credentials:

```env
PORT=5000
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

Start the local API development server:

```bash
node index.js
```

You should see a message stating: `Server running smoothly on http://localhost:5000`.

### 3. Open the Frontend

Since the frontend uses vanilla web files, you do not need to run a server for it.

1. Navigate to the `frontend/` folder.
2. Double-click `index.html` to launch it directly inside your web browser.
3. Start typing questions or click a suggestion chip to test out the live bot!

---

## ⚙️ AI Configuration Details

The backend utilizes the highly efficient `gemini-2.5-flash` model under a zero-cost developer billing structure. The model is tuned with the following constraints:

- **System Prompt:** Enforces a professional, factual, and empathetic assistant persona focused strictly on Indian public policies.
- **Structure:** Instructs the model to dynamically break down answers using standard headers: `Eligibility`, `Benefits`, `How to Apply`, and `Required Documents`.
- **Temperature (`0.3`):** Lowered to favor strict factual retention over creative text generation.
- **Max Output Tokens (`2000`):** Set with an expanded ceiling limit to allow complete, deep data lists without truncating text mid-sentence.

---

## 🛡️ License

This project is open-source and available under the [MIT License](LICENSE).