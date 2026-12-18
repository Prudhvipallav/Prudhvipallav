<a href="https://prudhvipallav.me">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="banner-dark.svg">
    <img src="banner-light.svg" width="100%" alt="Prudhvi, software developer who designs the system before the code">
  </picture>
</a>

I'm a third-year B.Tech student in AI & Data Science at JNN Institute of Engineering, Chennai. I write the design doc first, then build the whole thing: browser agents, offline mesh networks, serverless pipelines and the apps on top.

**Open to software development internships.** Right now I'm contributing to CHAOSS CollectOSS, building AION, a private notes and reminders app with on-device AI, and shipping ROVE one pull request at a time.

<a href="https://prudhvipallav.me/#projects">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="stats-dark.svg">
    <img src="stats-light.svg" width="100%" alt="#1 of 126 teams, 24 projects built, 7 hackathon builds, 6 live deployments">
  </picture>
</a>

<a href="https://prudhvipallav.me/#work"><img src="board.svg" width="100%" alt="Now showing: AION, Bantu, TechForge 2026, JNN Gate Pass, MeshLink, Confide, CopilotAudit-Gym"></a>

<a href="https://github.com/Prudhvipallav">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="github-dark.svg">
    <img src="github-light.svg" width="100%" alt="On GitHub in the last 12 months: 488 commits and 91 pull requests merged, across 10 repos, private ones included.">
  </picture>
</a>

<a href="https://github.com/Prudhvipallav">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Prudhvipallav/Prudhvipallav/output/streak-dark.svg">
    <img src="https://raw.githubusercontent.com/Prudhvipallav/Prudhvipallav/output/streak-light.svg" width="100%" alt="Contribution streak: current streak, longest streak and contributions in the last 12 months, redrawn every night">
  </picture>
</a>

### Open source

I contribute to CHAOSS, the open-source project that measures the health of open-source communities. Each pull request below was run and tested on my own machine before it went up for review.

- <img src="pr-merged.svg" height="20" align="top" alt="MERGED"> **[Stop writing facade activity to the log tables](https://github.com/chaoss/CollectOSS/pull/632)** · <sub>chaoss/CollectOSS #632</sub><br>Stopped CollectOSS's git collector from writing status rows into three PostgreSQL tables nothing read. The same messages still go to the logger. On a fresh database it collected 36,378 commits and wrote 0 log rows.<br><sub>Python · PostgreSQL</sub>
- <img src="pr-review.svg" height="20" align="top" alt="IN REVIEW"> **[Split compose into measurement and UI files](https://github.com/chaoss/collectoss-monitoring/pull/22)** · <sub>chaoss/collectoss-monitoring #22</sub><br>Split the Prometheus and Grafana monitoring stack so the exporters run next to each CollectOSS database and one Grafana watches them all. Adding a server is now one file. Tested with two stacks on Docker.<br><sub>Docker Compose · Prometheus · Grafana</sub>
- <img src="pr-review.svg" height="20" align="top" alt="IN REVIEW"> **[Import get_session and get_engine from collectoss.application.db](https://github.com/chaoss/CollectOSS/pull/641)** · <sub>chaoss/CollectOSS #641</sub><br>Moved 21 modules to import the database session helpers from where they're defined, a first step in untangling import side effects. Checked every changed module in a fresh Python process.<br><sub>Python · SQLAlchemy</sub>
- <img src="pr-hold.svg" height="20" align="top" alt="ON HOLD"> **[Remove unused log tables (migration 48)](https://github.com/chaoss/CollectOSS/pull/640)** · <sub>chaoss/CollectOSS #640</sub><br>The follow-up: an Alembic migration that drops the four unused log tables and their models, with a downgrade that rebuilds them. Tested upgrade and downgrade both ways. The maintainer is holding it until other schema changes land.<br><sub>Python · Alembic · PostgreSQL</sub>

I also review and test other people's pull requests: [8Knot query metrics dashboard](https://github.com/chaoss/collectoss-monitoring/pull/20) (chaoss/collectoss-monitoring #20).

### What I've built

<sub>Click one to open it.</sub>

<details>
<summary><b>AION</b> · Open source, local-first</summary>
<br>
Private notes, tasks and reminders for your laptop and phone, with a small AI that runs on your own device.<br><br><i>Your memory is a folder of Markdown; everything else is an index over it.</i>
<br><br>
<sub>Rust · Tauri 2 · React · TypeScript · Kotlin · Jetpack Compose</sub>
<br><br>
<a href="https://prudhvipallav.me/#aion">How it works, with a diagram →</a>
<br><br>
</details>
<details>
<summary><b>Bantu</b> · Internal SIH winner · 1st of 126 teams</summary>
<br>
A browser agent that redacts your private data on-device before any LLM sees the page.<br><br><i>Fail closed: if redaction fails, nothing is sent.</i>
<br><br>
<sub>JavaScript · Chrome MV3 · Python · FastAPI · pico.js</sub>
<br><br>
<a href="https://prudhvipallav.me/#bantu">How it works, with a diagram →</a>
<br><br>
</details>
<details>
<summary><b>TechForge 2026</b> · Team of 4 · Used in production</summary>
<br>
Registrations, payments and tickets for a national-level college tech fest.
<br><br>
<sub>JavaScript · Node.js · Express · PhonePe · Cloudinary</sub>
<br><br>
<a href="https://prudhvipallav.me/#techforge">How it works, with a diagram →</a>
<br><br>
</details>
<details>
<summary><b>JNN Gate Pass</b> · Requested by the college</summary>
<br>
Replaces paper outpasses with a parent-verified approval chain and a QR check at the gate.<br><br><i>Row-level security on every table, not just checks in the API.</i>
<br><br>
<sub>TypeScript · Node.js · Supabase · Kotlin · Jetpack Compose · React · FCM · MSG91</sub>
<br><br>
<a href="https://prudhvipallav.me/#gatepass">How it works, with a diagram →</a>
<br><br>
</details>
<details>
<summary><b>MeshLink</b> · Solvix'26 · The Red Smurfs</summary>
<br>
Chat and SOS that hop from phone to phone, with no internet and no signal.<br><br><i>No central server: every phone routes, any phone can be the gateway.</i>
<br><br>
<sub>Kotlin · Jetpack Compose · Nearby Connections · ECDSA · AES-GCM</sub>
<br><br>
<a href="https://prudhvipallav.me/#meshlink">How it works, with a diagram →</a>
<br><br>
</details>
<details>
<summary><b>Confide</b> · Solvix'26 · Problem 7</summary>
<br>
A personal AI whose memory stays on your device. The cloud only ever sees placeholders.<br><br><i>Placeholders go out; real values come back only on the device.</i>
<br><br>
<sub>Python · FastAPI · React · GLiNER · LM Studio · Claude API</sub>
<br><br>
<a href="https://prudhvipallav.me/#confide">How it works, with a diagram →</a>
<br><br>
</details>
<details>
<summary><b>CopilotAudit-Gym</b> · OpenEnv Hackathon · Live on Hugging Face</summary>
<br>
An RL environment for AI governance review, with a small model trained on it using GRPO.<br><br><i>Deterministic grader, dense reward: reproducible by design.</i>
<br><br>
<sub>Python · FastAPI · Gradio · TRL · PEFT · Docker · HF Spaces</sub>
<br><br>
<a href="https://prudhvipallav.me/#copilot">How it works, with a diagram →</a>
<br><br>
</details>

### Try one live

- **[CopilotAudit-Gym](https://huggingface.co/spaces/Prudhvi06/Co-Pilot_Audit_Gym)**: An RL environment for AI governance review, with a small model trained on it using GRPO.
- **[NetPulse](https://cognita-netpulse.netlify.app)**: A Wi-Fi quality monitor in the browser that tells you why your connection got worse.
- **[Love Letter](https://love-letter-2kv.pages.dev/)**: An animated letter you send as a link: a willow island, a rose that turns into a heart, then your message, all drawn in code characters.
- **[ROVE](https://introex.in)**: Turns a city into a social game: join real activities, meet people, earn reputation by showing up.
- **[prudhvipallav.me](https://prudhvipallav.me)**: this whole list as an interactive metro map, and the other 17 projects

### The code

My repos are private by choice. I'm happy to walk through any of them on a call.

**Reach me:** [prudhvipallavkumarbomidi@gmail.com](mailto:prudhvipallavkumarbomidi@gmail.com) · [prudhvipallav.me](https://prudhvipallav.me)<br>
**Also on GitHub:** [@prudhvipallavkumarbomidi](https://github.com/prudhvipallavkumarbomidi) · [@dhruva8405](https://github.com/dhruva8405)

<!-- Generated by tools/profile-cards.mjs in the portfolio repo, from js/data.js. Edit there, not here. -->
