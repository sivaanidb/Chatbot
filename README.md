# Chatbot

A lightweight, client-side web chatbot built with plain HTML, CSS, and JavaScript that connects to the Groq Chat Completions API.

## Features

- Centered chat layout with a scrollable message history
- Distinct message bubbles for user prompts and bot replies
- Send messages by clicking **Enter** or pressing the **Enter** key
- Basic HTTP and network error display in the chat thread
- Safe text rendering via `textContent`

## Files

- `index.html` — Page structure, intro card, message area, and input bar
- `style.css` — Card styling, flex layout, and bubble colors
- `script.js` — Groq API requests, message rendering, and input handlers

## Setup

1. Keep `index.html`, `style.css`, and `script.js` in the same folder.
2. Open `script.js` and replace `GROQ_API_KEY` with your Groq API key.
3. Optionally update `MODEL` (currently `openai/gpt-oss-20b`) or the system prompt.
4. Open `index.html` in a browser (or run it through a local server).
