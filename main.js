/* ========================
   STARTER PROMPT CONTENT
   ======================== */
const STARTER_PROMPT = `# Product Prototype Brief

## What I'm Building
[One sentence describing the AI-powered tool you want to prototype]

## Target User
- **Who**: [Role or persona, e.g. "Policy analysts in government departments"]
- **Context**: [Where/when they'd use this, e.g. "During document review workflows"]
- **Pain point**: [What problem this solves, e.g. "Manually reading 100-page reports to extract key findings"]

## Core Interaction
The primary interface should be a **[chat / dashboard / document viewer / form]** where the user can:
1. [First key action, e.g. "Upload or paste a document"]
2. [Second key action, e.g. "Ask questions about the document in natural language"]
3. [Third key action, e.g. "Get structured summaries with source citations"]

## Visual Style
- **Layout**: Sidebar + main content area (see whitelabel templates)
- **Typography**: Plus Jakarta Sans for headings, Inter for body text
- **Primary colour**: #0079F2 (or substitute with partner brand colour)
- **Tone**: Professional, trustworthy, minimal — suitable for government/enterprise

## Technical Requirements
- React + TypeScript + Tailwind CSS
- Responsive (works on desktop and tablet)
- Dark mode support via CSS custom properties
- No authentication required for prototype
- Mock the AI responses with realistic placeholder data

## Key Screens
1. **Main view**: [Describe the primary screen layout]
2. **Empty state**: [What the user sees before they do anything]
3. **Result state**: [What a successful output looks like]

## Mock Data
Include realistic example content so the prototype feels real from day one.
Example: [Brief description of the mock scenario, e.g. "A 40-page NHS policy document with 3 key recommendations extracted"]`;


/* ========================
   INJECT STARTER PROMPT
   ======================== */
const promptEl = document.getElementById('starter-prompt-text');
if (promptEl) promptEl.textContent = STARTER_PROMPT;


/* ========================
   THEME TOGGLE
   ======================== */
const html = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

const saved = localStorage.getItem('theme');
if (saved === 'dark') html.classList.add('dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = html.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}


/* ========================
   WHY ACCORDION
   ======================== */
const whyTrigger = document.getElementById('why-trigger');
const whyPanel   = document.getElementById('why-panel');

if (whyTrigger && whyPanel) {
  whyTrigger.addEventListener('click', () => {
    const isOpen = whyTrigger.getAttribute('aria-expanded') === 'true';
    whyTrigger.setAttribute('aria-expanded', String(!isOpen));
    whyPanel.hidden = isOpen;
  });
}


/* ========================
   COPY BUTTON
   ======================== */
const copyBtn   = document.getElementById('copy-prompt-btn');

if (copyBtn) {
  const iconCopy  = copyBtn.querySelector('.icon-copy');
  const iconCheck = copyBtn.querySelector('.icon-check');
  const copyLabel = copyBtn.querySelector('.copy-label');

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(STARTER_PROMPT).then(() => {
      if (iconCopy)  iconCopy.style.display  = 'none';
      if (iconCheck) iconCheck.style.display = 'block';
      if (copyLabel) copyLabel.textContent   = 'Copied!';

      setTimeout(() => {
        if (iconCopy)  iconCopy.style.display  = 'block';
        if (iconCheck) iconCheck.style.display = 'none';
        if (copyLabel) copyLabel.textContent   = 'Copy .md';
      }, 2000);
    });
  });
}


/* ========================
   FEEDBACK WIDGET
   ======================== */
const btnUseful    = document.getElementById('btn-useful');
const btnMissing   = document.getElementById('btn-missing');
const btnClose     = document.getElementById('btn-close-feedback');
const feedbackPanel  = document.getElementById('feedback-panel');
const feedbackQuestion = document.getElementById('feedback-question');
const feedbackComment  = document.getElementById('feedback-comment');
const btnSubmit    = document.getElementById('btn-submit-feedback');
const feedbackForm = document.getElementById('feedback-form');
const feedbackThanks = document.getElementById('feedback-thanks');

const QUESTIONS = {
  useful:  "What's been most useful? What helped you move forward?",
  missing: "What's missing or unclear? What would have helped you?",
};

const PLACEHOLDERS = {
  useful:  "e.g. The starter prompt made it really easy to get going...",
  missing: "e.g. I couldn't find guidance on how to handle dark mode in the templates...",
};

let activeSentiment = null;

function openFeedback(sentiment) {
  activeSentiment = sentiment;

  btnUseful.classList.toggle('active',  sentiment === 'useful');
  btnMissing.classList.toggle('active', sentiment === 'missing');
  btnClose.hidden = false;

  feedbackQuestion.textContent   = QUESTIONS[sentiment];
  feedbackComment.placeholder    = PLACEHOLDERS[sentiment];
  feedbackComment.value          = '';
  btnSubmit.disabled             = true;
  feedbackPanel.hidden           = false;
  feedbackComment.focus();
}

function closeFeedback() {
  activeSentiment = null;
  btnUseful.classList.remove('active');
  btnMissing.classList.remove('active');
  btnClose.hidden      = true;
  feedbackPanel.hidden = true;
  feedbackComment.value = '';
}

if (btnUseful)  btnUseful.addEventListener('click',  () => openFeedback('useful'));
if (btnMissing) btnMissing.addEventListener('click', () => openFeedback('missing'));
if (btnClose)   btnClose.addEventListener('click',   closeFeedback);

if (feedbackComment) {
  feedbackComment.addEventListener('input', () => {
    if (btnSubmit) btnSubmit.disabled = !feedbackComment.value.trim();
  });
}

if (btnSubmit) {
  btnSubmit.addEventListener('click', () => {
    if (!activeSentiment || !feedbackComment.value.trim()) return;

    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Sending...';

    /* No server in the static version — just show success after a brief delay */
    setTimeout(() => {
      feedbackForm.hidden   = true;
      feedbackThanks.hidden = false;

      setTimeout(() => {
        feedbackForm.hidden   = false;
        feedbackThanks.hidden = true;
        closeFeedback();
        btnSubmit.textContent = 'Send feedback';
      }, 3000);
    }, 600);
  });
}
