# 📬 Random Subject Line Generator

A simple React app that picks random email subject lines in a variety of styles, with your own topic and company name if you like. Great for marketers, writers, or anyone looking to spice up their emails.

**[Try the live demo](https://theenigmathatisme.github.io/RandomSubjectLine/)**

## ✨ Features

🎯 Choose from 11 styles:
- Funny
- Serious
- Random
- Urgent
- Friendly
- Clickbait
- Inspirational
- Question-Based
- Emoji-Powered
- Seasonal
- Professional

✏️ Add a topic, a company name or both to get lines written around them

🎰 Slot machine effect each time you generate a line

📋 Copy a line to your clipboard with one click

🔒 Runs entirely in your browser, with no account or API key

## 🚀 Getting Started

You need [Node.js](https://nodejs.org/) 20.19+ or 22.12+, which includes npm.

```bash
git clone https://github.com/TheEnigmaThatIsMe/RandomSubjectLine.git
cd RandomSubjectLine
npm install
npm run dev
```

The app will be available at [http://localhost:5173/RandomSubjectLine/](http://localhost:5173/RandomSubjectLine/).

### Other commands

| Command | What it does |
| --- | --- |
| `npm run build` | Type-check and build the app into `dist` |
| `npm run preview` | Serve the built app locally |
| `npm run lint` | Check the code with ESLint |

## 🧠 How It Works

The subject lines live in [`src/subject-lines.json`](src/subject-lines.json), grouped by style. When you click Generate, the app picks a random line from the selected style and never shows the same line twice in a row.

Some lines are templates that contain `{topic}` or `{company}`, such as `The truth about {topic} will blow your mind`. If you fill in a field, the app picks only from the templates it can complete. If you leave both empty, it picks only from the plain lines.

To add a line or template, add it to a style's list in that file. To add a style, add a new key with its own list, and a button for it appears automatically. Include at least two templates for each field, so there is always a different one to show next.

## 🛠️ Built With

React, TypeScript, Vite and Tailwind CSS.

## 📦 Deployment

Every push to `master` builds the app and deploys it to GitHub Pages.
