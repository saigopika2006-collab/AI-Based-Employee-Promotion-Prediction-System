# AI Promotion Prediction System

A web app powered by Claude AI that analyzes employee data and predicts promotion likelihood.

---

## Project Structure

```
promotion-prediction/
├── index.html   — main page & form
├── style.css    — all styling
├── app.js       — AI prediction logic
└── README.md    — this file
```

---

## Setup & Run

### Step 1 — Get your Anthropic API Key

1. Go to https://console.anthropic.com
2. Sign in or create a free account
3. Navigate to **API Keys** → **Create Key**
4. Copy the key (starts with `sk-ant-...`)

### Step 2 — Add your API key

Open `app.js` and replace the placeholder on line 7:

```js
const API_KEY = "YOUR_API_KEY_HERE";
```

Replace it with your actual key:

```js
const API_KEY = "sk-ant-api03-xxxxxxxxxxxxxxxx";
```

### Step 3 — Run in VS Code

**Option A — Live Server (recommended)**
1. Install the **Live Server** extension in VS Code
   (Search: `ritwickdey.LiveServer`)
2. Right-click `index.html` → **Open with Live Server**
3. The app opens at `http://127.0.0.1:5500`

**Option B — Open directly**
1. Just double-click `index.html` to open in your browser
2. Note: Some browsers block API calls from `file://` — use Live Server if this happens

---

## How to Use

1. Fill in employee details (name, department, role, years)
2. Adjust sliders for performance rating, KPI %, training, and projects
3. Select qualitative factors (leadership, teamwork, innovation)
4. Click **Predict Promotion Likelihood**
5. Get a full AI-generated analysis in seconds

---

## What the AI Returns

- Promotion score (0–100)
- High / Medium / Low likelihood badge
- One-line verdict
- Key strengths (3 items)
- Areas to improve (2 items)
- Recommended promotion timeline
- Detailed analysis paragraph

---

## Notes

- Your API key is only used client-side in your browser — it is not sent anywhere else
- For production use, move the API call to a backend server to keep the key secret
- Requires an internet connection to call the Anthropic API
