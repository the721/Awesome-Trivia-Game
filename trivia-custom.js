/* =========================================================================
   The Wicked Awesome Trivia Game — Custom Questions & Categories Expansion
   =========================================================================
   HOW TO ADD NEW CATEGORIES OR QUESTIONS (NO EDITS TO index.html NEEDED!):

   1. ADD A BRAND-NEW TOPIC CATEGORY BUTTON:
      Copy the example block below, remove the `//` comment slashes at the
      start of those lines, and add as many `Question | Answer | Fact` lines
      as you want! Your new button will appear automatically under
      "🧠 Topic Categories" with its own color badge and live counter.

      • Optional Section Prefixes:
        - Default:           window.TRIVIA_RAW["✈️ Aviation"] = `...`;   -> Topic Categories
        - Potent Potables:   window.TRIVIA_RAW["potables:🔥 Extreme"] = `...`; -> Potent Potables
        - Age Brackets:      window.TRIVIA_RAW["ages:Ages 70+"] = `...`; -> Age Brackets

   2. ADD MORE QUESTIONS TO AN EXISTING CATEGORY:
      Open that category's .js file (like trivia-categories-1.js) and paste
      more `Question | Answer | Fact` lines before the closing `;`!

   3. THREE QUICK FORMATTING RULES:
      • Put each entry on ONE line with two `|` pipes:  Question | Answer | Fact
      • Do NOT use backticks (`) or backslashes (\) inside your text (use ' or " and /).
      • Save the file, refresh index.html, and click "🔍 Audit Qs" in the top bar
        to verify zero missing facts, extra pipes, or duplicate questions!
   ========================================================================= */

window.TRIVIA_RAW = window.TRIVIA_RAW || {};

// EXAMPLE TEMPLATE (Uncomment the 4 lines below to test auto-discovery!):
// window.TRIVIA_RAW["✈️ Aviation"] = `
// What four aerodynamic forces act on an airplane in flight? | Lift, weight, thrust, and drag | In steady, unaccelerated level flight, lift equals weight and thrust equals drag.
// What standard sea-level altimeter pressure setting is dialed in at or above FL180 in the U.S.? | 29.92 inches of mercury (1013.25 hPa) | Flying standard pressure above 18,000 feet MSL ensures every high-altitude aircraft shares the same vertical datum.
// `;
