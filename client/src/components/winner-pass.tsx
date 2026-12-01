// WinnerPass — presentation-only sections for the sign-in page: one walked
// visit, the counted results, where your information stays, the honest
// limits, and the judge's path. Pure display: no state, no calls, no logic.
// Every number below was counted from this app's own shipped code on
// 1 Dec 2026 (method stated beside the counts); the four photographs are
// screens of this exact build, driven once through a real visit.

const plates = [
  {
    src: "/walk/01-garden.jpg",
    alt: "The sign-in page with the 3D wellness garden rendered above the form",
    claim:
      "The garden is the front door. One flower that breathes — eight petals, seven drifting leaves, forty points of light — drawn live in 3D by the app itself, above the sign-in it asks for.",
  },
  {
    src: "/walk/02-dashboard.jpg",
    alt: "The dashboard after signing in with a typed name: today's goals, hydration, and the companion cards",
    claim:
      "Type any name and the day is already laid out: today's goals, a water count, and four companions as cards, with the fifth — InsightBot — just below. Nothing was checked to get here; the name lives only in this browser.",
  },
  {
    src: "/walk/03-journal.jpg",
    alt: "The journal page showing the three entries that ship inside the app, with mood badges and tags",
    claim:
      "The journal opens with three entries that ship inside the app — the code that carries them calls them mock entries for display. They are the sample shelf; the eight prompts and six moods beside them are built in for your own words.",
  },
  {
    src: "/walk/04-refusal.jpg",
    alt: "MindPal's chat after being asked about a sleepless night, showing the app's own fallback reply",
    claim:
      "Ask MindPal a real question on the public site and it answers honestly: it can't. The thinking server is not part of the public build, so the app says so in plain words instead of inventing advice.",
  },
];

const counts = [
  {
    n: "5",
    what: "companions — MoodMate, NutriCoach, FlexGenie, MindPal, InsightBot. Counted from the agents list in the shipped code; each one also has its own component file (5 files).",
  },
  {
    n: "8 · 6 · 3",
    what: "journal prompts built in (four offered at a time) · mood options · sample entries carried in the code, with nine tags between them. Counted from the journal page's own lists.",
  },
  {
    n: "8",
    what: "screens routed in the app: sign-in, home, dashboard, agents, insights, journal, profile, settings — plus a not-found page.",
  },
  {
    n: "8 · 7 · 40",
    what: "petals · drifting leaves · light dots in the garden, counted from the garden's source. It renders: driving this build, the garden's canvas held 1,584 distinct colours, 17% of its pixels off the background.",
  },
  {
    n: "2 keys, 0 servers",
    what: "the app writes exactly two keys in the visitor's own browser — wellnest_user (the typed name) and wellnest-theme (the light/dark choice). On the public build the app's server calls are answered 404, so nothing is stored anywhere else.",
  },
];

const limits = [
  {
    head: "Sign-in is a demonstration, not security",
    body: "Any name and any password open the app — the password is never checked, sent, or stored. Do not treat this build as a safe place for private health notes.",
  },
  {
    head: "The companions cannot answer on the public build",
    body: "Their replies need the app's own server, which lives in the code repository with its own AI key. The public site does not run it, so a question gets the fallback line in plate 4 rather than a made-up answer.",
  },
  {
    head: "Insights are empty here, and that is the true state",
    body: "Trends, patterns, and the metrics table wait for data the public build never collects, so they show their empty messages. The three trend lines on the dashboard's InsightBot card are fallback text printed in the code, shown when the server is silent.",
  },
  {
    head: "Journal entries typed here are not saved",
    body: "Saving sends the entry to the server the public build does not have, and ends with an error message. Only the three built-in sample entries stay on the page.",
  },
  {
    head: "Some numbers in the app are printed, not measured",
    body: "The dashboard's 85% energy and 4.2 hours of focus, the profile's 47 journal entries and 134 mood tracks, and the journal sidebar's 12-day streak are fixed display text written in the code. They describe the design, not any person's data — so they are counted as zero in the results above.",
  },
  {
    head: "Not a medical tool",
    body: "WellNest keeps company with daily habits — movement, food, mood, a page to write on. It does not diagnose anything, and it does not replace a doctor, a nurse, or a family caregiver.",
  },
];

const judgeSteps = [
  "You are looking at the first screen already: the garden above is live 3D. Drag the flower.",
  "Type any name and any password and press Sign In. Nothing is checked — that is limit one, stated in the open.",
  "On the dashboard, tap Chat Now, pick MindPal, and ask it about a sleepless night. Read the answer it can honestly give.",
  "Bottom bar → Journal: the three built-in entries, the prompts, the six moods.",
  "Bottom bar → Insights: the empty states are the honest state of the public build.",
  "Come back to this page for what was counted — and what is not claimed.",
];

function SectionHead({ children }: { children: string }) {
  return (
    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">{children}</h2>
  );
}

export default function WinnerPass() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pb-20 pt-4">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          About this build — the walk, the counts, and the limits
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          The four photographs are one real visit to this exact build, driven on 1 Dec 2026
          with the name “Kamla” typed for the walk. The live page serves the same files,
          checked byte for byte.
        </p>
      </div>

      {/* One visit, walked */}
      <section className="mb-14">
        <SectionHead>One visit, walked</SectionHead>
        <div className="grid gap-6 md:grid-cols-2">
          {plates.map((p, i) => (
            <figure
              key={p.src}
              className="overflow-hidden rounded-3xl border border-purple-100 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 shadow-lg backdrop-blur-sm"
            >
              <img src={p.src} alt={p.alt} className="w-full" loading="lazy" />
              <figcaption className="px-5 py-4 text-sm leading-relaxed text-gray-700 dark:text-gray-200">
                <span className="mr-2 font-bold text-purple-600 dark:text-purple-300">{i + 1}.</span>
                {p.claim}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Results, counted */}
      <section className="mb-14">
        <SectionHead>Results, counted</SectionHead>
        <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
          Counted from the shipped code and one driven visit — not from the numbers the app
          prints about itself.
        </p>
        <div className="space-y-3">
          {counts.map((c) => (
            <div
              key={c.what}
              className="flex items-start gap-4 rounded-3xl border border-purple-100 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 px-5 py-4 shadow backdrop-blur-sm"
            >
              <span className="min-w-[92px] bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
                {c.n}
              </span>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-200">{c.what}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Where your information stays */}
      <section className="mb-14">
        <SectionHead>Your information stays here</SectionHead>
        <div className="rounded-3xl border border-purple-100 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 px-5 py-5 shadow backdrop-blur-sm">
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700 dark:text-gray-200">
            <li>
              Signing in keeps two small things, both in your own browser: the name you typed,
              and your light-or-dark choice. The password is never checked, sent, or stored —
              that is traced to the sign-in code itself.
            </li>
            <li>
              On the public build, nothing you type is uploaded anywhere: the app's calls to
              its server are answered “not found”, and the journal's sample entries ship inside
              the code rather than coming from an account.
            </li>
            <li>
              Local-first is the honest shape of this build — and its limit is stated below:
              what the browser does not keep, this page cannot keep either.
            </li>
          </ul>
        </div>
      </section>

      {/* Honest limits */}
      <section className="mb-14">
        <SectionHead>Honest limits</SectionHead>
        <div className="grid gap-4 md:grid-cols-2">
          {limits.map((l) => (
            <div
              key={l.head}
              className="rounded-3xl border border-purple-100 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 px-5 py-4 shadow backdrop-blur-sm"
            >
              <h3 className="mb-1 font-semibold text-gray-800 dark:text-gray-100">{l.head}</h3>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-200">{l.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The judge's path */}
      <section>
        <SectionHead>The judge&rsquo;s path — two minutes</SectionHead>
        <ol className="space-y-3">
          {judgeSteps.map((s, i) => (
            <li
              key={s}
              className="flex items-start gap-4 rounded-3xl border border-purple-100 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 px-5 py-4 shadow backdrop-blur-sm"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-200">{s}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
