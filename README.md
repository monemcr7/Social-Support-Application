# Social Support Application -- AI-Assisted Form

This is a front-end case study for a government-style social support
portal.

The idea is simple: users go through a 3-step form to apply for
financial support. In the last step, they can use an AI helper ("Help me
write") to generate or improve their answers.

I focused on building something that feels close to production quality
--- not just a demo. That means clean structure, good UX, proper
validation, RTL support, and safe AI integration.

------------------------------------------------------------------------

## Tech stack

Here's what I used and why:

  -----------------------------------------------------------------------
  Concern                 Choice                  Notes
  ----------------------- ----------------------- -----------------------
  Framework               Next.js 16 (App Router) Gives me API routes for
                                                  the AI proxy + clean
                                                  structure

  Language                TypeScript (strict)     Helps keep forms + API
                                                  contracts safe

  Styling                 Tailwind CSS v4         Fast to build with and
                                                  works well with RTL

  Forms                   React Hook Form + Zod   Lightweight + great
                                                  validation experience

  State                   Context API +           Simple and enough for
                          useReducer              this scale (no need for
                                                  Redux)

  HTTP                    Axios (client) / fetch  Axios for timeout
                          (server)                handling, fetch on
                                                  server

  i18n                    i18next + react-i18next Handles EN + AR +
                                                  direction switching

  Validation              Zod                     Shared schemas with
                                                  localized messages
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## Quick start

``` bash
npm install

cp .env.example .env.local
# add your OPENAI_API_KEY

npm run dev
```

Open: http://localhost:3000

Other scripts:

``` bash
npm run build
npm run start
npm run lint
```

------------------------------------------------------------------------

## OpenAI setup

The API key is never exposed to the browser.

Instead: - Frontend calls `/api/ai` - The server route attaches the API
key - Then forwards the request to OpenAI

Steps:

1.  Get a key from https://platform.openai.com/api-keys\
2.  Copy `.env.example` → `.env.local`\
3.  Add: OPENAI_API_KEY=sk-... OPENAI_MODEL=gpt-3.5-turbo
4.  Restart the dev server

If the key is missing or invalid, the AI feature just shows an error
message --- the rest of the app still works normally.

------------------------------------------------------------------------

## Project structure

social-support-app/
├── app/
│   ├── api/ai/route.ts         # Secure OpenAI proxy (keeps API key server-side)
│   ├── apply/page.tsx          # Main multi-step form (/apply)
│   ├── success/page.tsx        # Submission success + reference ID
│   ├── layout.tsx              # Root layout + i18n provider
│   ├── page.tsx                # Redirects "/" → "/apply"
│   └── globals.css             # Tailwind styles + RTL support
│
├── components/ui/              # Reusable UI components
│   ├── Button.tsx
│   ├── Field.tsx               # Label, hint, error handling (ARIA)
│   ├── Input.tsx
│   ├── Select.tsx
│   ├── TextArea.tsx
│   ├── Modal.tsx               # Accessible modal (focus + Esc handling)
│   ├── Stepper.tsx             # Progress indicator
│   └── LanguageSwitcher.tsx    # EN ⇄ AR toggle (LTR/RTL)
│
├── features/form/              # Form logic & steps
│   ├── FormWizard.tsx          # Step navigation + submission flow
│   ├── Step1Form.tsx           # Personal information
│   ├── Step2Form.tsx           # Financial details
│   ├── Step3Form.tsx           # Situation description + AI assist
│   ├── AIHelperButton.tsx      # AI trigger
│   ├── AISuggestionModal.tsx   # AI response handling (edit/apply)
│   ├── schemas.ts              # Zod validation schemas
│   └── types.ts                # Shared TypeScript types
│
├── hooks/
│   ├── useAIHelper.ts          # AI request lifecycle + cancellation
│   └── useDebouncedCallback.ts # Prevent duplicate triggers
│
├── services/api/
│   ├── openai.ts               # Client → /api/ai communication
│   └── submit.ts               # Mock submission logic
│
├── store/
│   └── FormContext.tsx         # Global state (Context + useReducer)
│
├── i18n/
│   ├── config.ts               # i18next setup
│   ├── I18nProvider.tsx        # Language + direction control
│   └── locales/
│       ├── en.json
│       └── ar.json
│
├── utils/
│   ├── cn.ts                   # Classname helper
│   └── constants.ts            # App constants
│
├── .env.example
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json

------------------------------------------------------------------------

## How the app works

### Step 1 --- Personal Info

Basic user data with validation.

### Step 2 --- Financial Info

More structured fields (numbers, selects, etc.).

### Step 3 --- Situation Description

3 textareas where users describe their situation.

Each textarea has a **"Help me write"** button: - Calls OpenAI - Shows
result in a modal - User can accept / edit / discard

------------------------------------------------------------------------

## Form approach

Each step is its own form (React Hook Form + Zod).

I didn't use one big form on purpose: - Easier to manage - Validation is
isolated - Cleaner UX

Also: You can't go to the next step unless the current one is valid.

------------------------------------------------------------------------

## State & persistence

Global state is handled with Context + useReducer.

Flow: 1. User submits a step 2. Data is saved in state 3. State is
synced to localStorage

If the user refreshes: - The app restores the draft - Shows a small
"restored draft" message

------------------------------------------------------------------------

## AI integration

Flow is pretty straightforward:

1.  Click "Help me write"
2.  Request goes to `/api/ai`
3.  Server calls OpenAI
4.  Result is shown in a modal

Inside the modal: - User can edit the text - Then apply it to the field

Handled cases: - Loading state - Timeout - API errors - Cancel request
if modal closes

------------------------------------------------------------------------

## i18n + RTL

-   Supports English and Arabic
-   Language switch updates:
    -   Text
    -   Layout direction (LTR / RTL)

RTL is handled using Tailwind logical classes and a small CSS override.

------------------------------------------------------------------------

## Accessibility

Basic accessibility is covered: - Labels connected to inputs - Error
messages readable - Modal focus handling - Escape key closes modal -
Progress indicator with ARIA

------------------------------------------------------------------------

## Submission

Submission is mocked: - Generates a reference ID - Redirects to success
page - Clears saved data

------------------------------------------------------------------------

## What I'd improve next

If I had more time:

-   Add unit tests (React Testing Library)
-   Add E2E tests (Playwright)
-   Use streaming responses for AI
-   Improve accessibility to full WCAG level
-   Add real backend instead of mock

------------------------------------------------------------------------

## Notes

This was built as a case study, but I tried to treat it like a real
product --- especially around structure, UX, and error handling.

------------------------------------------------------------------------

## License

Case study project --- for review only.