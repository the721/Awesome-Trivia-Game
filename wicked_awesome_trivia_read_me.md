# ⚡ The Wicked Awesome Trivia Game — Owner's Guide & Expansion Manual

Welcome to **The Wicked Awesome Trivia Game**! Because your game engine (`index.html`) is separated from your trivia data packs (`trivia-*.js`), you can expand your question pool, invent brand-new categories, or edit existing facts anytime using a plain text editor (like Notepad, TextEdit, or VS Code)—**without ever touching `index.html`**.

---

## 📁 1. Your 8 Game Files (Keep Together in One Folder)

All 8 files must stay together in the same flat folder (no subfolders needed):

* `index.html` — The main game engine, WebRTC buzzer system, synth audio, live player rankings, and built-in Question Auditor.
* `trivia-ages-1.js` — Ages 5–10 (100 Qs) & Ages 11–19 (100 Qs)
* `trivia-ages-2.js` — Ages 20–29 (100 Qs) & Ages 30–39 (100 Qs)
* `trivia-ages-3.js` — Ages 40–49 (100 Qs) & Ages 50–65+ (100 Qs)
* `trivia-categories-1.js` — Space, Science, Literature & Geography (50 Qs each)
* `trivia-categories-2.js` — Movies, TV Shows & Games (50 Qs each)
* `trivia-potables.js` — Potent Potables Wildcard: Easy (67), Medium (67) & Hard (66)
* `trivia-custom.js` — **Your personal expansion file** for adding custom categories and questions!

> **Filename Tip:** If your browser ever appends `_2` or `(1)` when downloading an updated file (for example, `index_2.html` or `trivia-ages-2_2.js`), rename it back to its exact original name above so `index.html` finds it automatically.

---

## ✨ 2. How to Add Brand-New Categories (`trivia-custom.js`)

`index.html` automatically scans `trivia-custom.js` on startup. Any new category block you add will automatically get its own colorful toggle button, question counter, and shuffle tracking on the Game Master screen!

### Step-by-Step:
1. Open `trivia-custom.js` in **Notepad** (Windows), **TextEdit** in plain-text mode (Mac), or **VS Code**.
2. At the bottom of the file, add a new `window.TRIVIA_RAW["Category Name"]` block wrapped in **backticks** (`` ` `` — the key right above `Tab`, next to `1`), ending with `;`:

```javascript
window.TRIVIA_RAW["🎵 90s Music"] = `
Which Seattle band released the 1991 album Nevermind? | Nirvana | Nevermind knocked Michael Jackson's Dangerous off the top of the Billboard 200 in January 1992.
Who sang the 1995 hit single "You Oughta Know"? | Alanis Morissette | Red Hot Chili Peppers bassist Flea played bass on the studio recording of the track.
`;
```

3. Save `trivia-custom.js` and refresh `index.html` in your browser. Your new **🎵 90s Music** button will appear immediately!

### Choosing Which Section Your New Button Appears In:
By default, custom categories appear under **🧠 Topic Categories**. You can route a custom button into any of the three dashboard sections by adding an optional prefix before a colon (`:`):

* **Topic Categories (Default):**
  `window.TRIVIA_RAW["✈️ Aviation"] = `...`;` ➔ Appears under **🧠 Topic Categories** as `✈️ Aviation`
* **Potent Potables Wildcard:**
  `window.TRIVIA_RAW["potables:🔥 Impossible"] = `...`;` ➔ Appears under **🍸 Potent Potables** as `🔥 Impossible`
* **Age Brackets:**
  `window.TRIVIA_RAW["ages:Ages 70+"] = `...`;` ➔ Appears under **🎂 Age Brackets** as `Ages 70+`

*(Note: If you don't put an emoji at the start of a Topic or Potables name, the game will automatically add a `✨` sparkle icon to the button for you.)*

---

## ➕ 3. How to Add Questions to Existing Categories

Want to add 20 more Space questions or 30 more Movies questions?

1. Open the file that holds that category (check Section 1 above—for example, `trivia-categories-1.js` has `"space"`, and `trivia-categories-2.js` has `"movies"`).
2. Scroll to the bottom of that category's list—right **before** the closing backtick and semicolon (`` `; ``).
3. Paste your new `Question | Answer | Fact` lines, one question per line.
4. Save the file and refresh your browser. All category totals and header counters update automatically!

---

## ⚠️ 4. The 4 Golden Formatting Rules

Follow these four rules whenever editing any `trivia-*.js` file so your questions parse cleanly every time:

1. **One Question Per Line with Two Pipes (`|`):**
   Every question must sit on a single line divided into **three parts** by two vertical pipe symbols (`|`):
   `Question text | Answer text | Single-line fun fact`
   *(Do not use the `|` symbol anywhere else inside your question, answer, or fact.)*
2. **Never Use Backticks (`` ` ``) Inside Your Text:**
   JavaScript uses the backtick character (`` ` ``) to mark the start and end of an entire category list. Always use normal straight apostrophes (`'`) and quotation marks (`"`) inside your questions and facts.
3. **Use Forward Slashes (`/`), Never Backslashes (`\`):**
   JavaScript treats backslashes (`\`) as special escape codes. Always use standard forward slashes (`/`) for fractions or pairs (like `1/2` or `AC/DC`).
4. **Optional Comments (`//` or `#`):**
   Any line inside a trivia block that starts with `//` or `#` (or is completely blank) is safely ignored by the game. You can use `//` to leave notes to yourself or temporarily hide a question without deleting it!

---

## 🔍 5. Auditing Your Changes (`🔍 Audit Qs`)

Every time you add or edit questions, let the built-in auditor double-check your work:

1. Open `index.html` in your browser.
2. Click the green **🔍 Audit Qs** button in the top-right navigation bar.
3. Verify the summary banner reads **`✅ 0 Data/Fact Errors Detected`**.

**What the Auditor Checks Automatically:**
* Missing answers or missing single-line fun facts
* Extra `|` pipe symbols accidentally typed inside a line
* Duplicate questions repeated across *any* category or file
* JavaScript syntax typos (such as a missing closing `` `; `` or a stray backtick)—if a syntax error ever happens in a `trivia-*.js` file, the Audit drawer pops open automatically on load and tells you the exact filename and line number!

---

## 🚀 6. Testing Locally vs. Updating Online (GitHub Pages)

### Testing on Your Computer (Offline / Local)
* Simply double-click `index.html` in your folder to open it in Chrome, Edge, Safari, or Firefox.
* Because all trivia packs use `<script src="...">` `.js` files instead of `fetch()`, everything loads instantaneously off your hard drive with zero CORS security errors.
* *(Note: Phones scanning the QR code can only reach your game once the files are hosted on a web URL like GitHub Pages, rather than a local `C:\` or `file://` path.)*

### Publishing Updates to GitHub Pages (So Phones Can Join)
Whenever you finish adding new questions or updating `trivia-custom.js`:

1. Open your repository on **GitHub.com**.
2. Click **Add file** ➔ **Upload files**.
3. Drag and drop your updated file(s) (for example, `trivia-custom.js`—or all 8 files if doing a full update) into the upload box so they overwrite the older versions in the root folder.
4. Click the green **Commit changes** button at the bottom.
5. Wait **60 to 90 seconds** for GitHub Pages to finish deploying.
6. **Hard-refresh** the Host browser (`Ctrl + F5` on Windows, `Cmd + Shift + R` on Mac) so your browser grabs the fresh trivia file instead of a cached copy!

---

## 🎮 7. Quick Game Master Tips

* **Preventing Double Points:** Clicking `✅ CORRECT` locks scoring for that question immediately so points can never be added twice by accident. Tap **🎲 NEXT QUESTION** (or **🔄 RESET BUZZERS**) when ready for the next round.
* **Wrong Answers & Steals:** Clicking `❌ WRONG (0) — NEXT` deducts **0 points** and automatically hands the floor to the next fastest player in the millisecond Runner-Up Queue.
* **Hiding the Answer Key:** If players can peek at your laptop or TV screen, click **🙈 Hide Answer** to mask both the Answer and the Fun Fact with `••••••••••` until someone wins the round.
* **Point Multipliers:** Switch the Scoreboard dropdown between **1 pt**, **10 pts**, and **100 pts** anytime—great for making a final "Boss Round" worth 100 points per question!