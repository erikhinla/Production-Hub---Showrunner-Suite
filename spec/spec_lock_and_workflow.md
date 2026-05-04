# TPDS / FLOW Agent OS — Spec Lock & Workflow

This document provides the definitive spec for all public-facing copy and a proposed workflow to remove you as a bottleneck.

---

## Part 1: Spec Lock

### 1) Definition: “Proof of System”

**Proof of System** is the verifiable demonstration of an orchestrated production infrastructure. Unlike simple asset creation, which produces one-off creative outputs, a Proof of System showcases a governed, repeatable pipeline that reliably transforms a locked set of inputs into a full suite of shippable, interdependent deliverables. It emphasizes the system’s architecture, observability, and quality control, proving the *how* is more valuable than the *what*.

### 2) System Map: The 10 Production Phases

This is the exact, ordered pipeline for TPDS, derived from the `MASTER_INDEX`.

| Phase | Name | Input | Output | Acceptance Check |
| :--- | :--- | :--- | :--- | :--- |
| **00** | **Canon Lock** | Raw scripts, world-building notes | Version-controlled, locked-down `.txt`, `.docx`, and `.pdf` scripts; voice & sound bibles | All files are read-only; checksums match. |
| **01** | **Audio Masters** | Locked scripts, voice specs | Mixed & mastered `.wav` and `.mp3` files for all episodes & trailers, meeting loudness specs | All audio files pass -16 LUFS & -1.0 dBTP checks. |
| **02** | **Stems & Sessions** | Raw voice renders, SFX library | Packaged `.zip` files of dialogue, music, and SFX stems per episode | File counts in each `.zip` match the session manifest. |
| **03** | **Transcripts & Show Notes** | Canon lock scripts, episode metadata | Formatted `.txt` and `.docx` transcripts; Markdown show notes for each episode | Word count of transcripts matches dialogue in audio masters. |
| **04** | **Artwork** | Visual bible, branding guide | Cover art, episode art, and social media headers in specified sizes and formats | All images are generated at the correct resolution and pass visual QC. |
| **05** | **Social Assets** | Audio masters, artwork, marketing copy | A full suite of short-form video clips, audiograms, and quote/character cards per episode | All assets are generated in correct formats/sizes with corresponding copy. |
| **06** | **Marketing Copy** | Core messaging document | Finalized loglines, pitches, hooks, and launch sequence copy | All copy is 100% aligned with the `CoreMessaging.md` file. |
| **07** | **Press Kit** | Marketing copy, key art | A `.md` file with all press kit text and a designed, press-ready `.pdf` one-sheet | PDF renders correctly and contains all required text sections. |
| **08** | **Publishing Setup** | Show metadata, hosting credentials | A complete set of platform submission checklists and a validated RSS feed | RSS feed passes validation with all required metadata fields populated. |
| **09** | **Website / Link Hub** | Website copy deck, all visual assets | A built, functional `index.html` file or a populated link-in-bio page | The final webpage renders correctly and all links are live. |

### 3) Terminology Lock

| Term | Definition | Acceptance Criteria |
| :--- | :--- | :--- |
| **ONE-SHOT** | A single, uninterruptible execution of the entire 10-phase production pipeline from a single command. | The system is invoked once and runs to completion or failure without human input. |
| **Atomic Build Mode** | The principle that a ONE-SHOT build is transactional: it either completes all 10 phases successfully or it fails and rolls back, leaving no partial state. | If any phase fails, no files are committed to the final delivery package. |
| **Orchestrated System** | The end-to-end infrastructure (FLOW Agent OS) that manages the pipeline, tools, data flow, and QC gates without manual intervention. | The entire process from phase 00 to 09 is executed by the agent, not a human. |
| **Build Cycle** | A single, complete run of the Atomic Build Mode, resulting in either a successful delivery package or a failed build log. | A build is initiated, and a terminal status of `COMPLETE` or `FAILED` is returned. |
| **Canon Lock** | The process of finalizing all creative inputs (scripts, bibles) into a read-only, version-controlled state that serves as the immutable source of truth for a build cycle. | All files in the `00_CANON_LOCK/` directory are hashed, and any change attempt aborts the build. |
| **QC Gates** | Automated checks at the end of each phase that validate outputs against the spec before the next phase can begin. | The “Acceptance Check” for each of the 10 phases must pass automatically. |

### 4) Claims Audit

- **“1 prompt”** → **SAFE ONLY IF SCOPED.**
    - **Correct Version:** “A single, orchestrated build initiated from a master runbook.” It’s not one sentence; it’s one execution command that triggers a pre-defined, complex pipeline. The prompt is the *entire configuration*, not a simple text query.

- **“Build time < 60 min”** → **SAFE ONLY IF SCOPED.**
    - **Correct Version:** “Key pipeline phases, like full-episode voice generation or social asset packaging, execute in minutes, not hours.” The full end-to-end build is longer, but individual high-value phases are extremely fast.

- **“Scored”** → **NOT TRUE YET.**
    - **Correct Version:** “Sound design and audio motifs are implemented.” We have a sound palette and SFX, but a full, generative musical score is not yet part of the automated pipeline.

- **“Delivered”** → **SAFE TO CLAIM NOW.**
    - **Correct Version:** “A complete, 196-item final delivery package, including audio masters, transcripts, artwork, and publishing specs, was generated in a single, orchestrated build.”

- **“No direction notes”** → **SAFE ONLY IF SCOPED.**
    - **Correct Version:** “No manual routing or coordination overhead.” The system executes based on the pre-defined `Canon Lock`. It doesn’t eliminate the need for creative direction *before* the lock, but it eliminates it *during* the build.

### 5) Vocabulary Lock

| Allowed (Infrastructure Framing) | Forbidden (Asset Creator Drift) |
| :--- | :--- |
| Orchestrated build | AI makes films |
| Governed production | AI-generated |
| Repeatable pipeline | Creative AI |
| Observable throughput | Content machine |
| Traceable outputs | Magic |
| QC gates | The AI decided |
| Canon lock | Prompt-to-movie |
| No manual routing | Unsupervised |
| System-native | Artificial intelligence |
| End-to-end workflow | Generative |
| Production infrastructure | Assets |
| Build cycle | AI output |

### 6) Teaser Thesis

> This is not a story about AI. It’s a story built by an orchestrated system. Every voice, every sound, every deliverable for the 4-episode series *The Passenger Doesn’t Speak* was produced in a single, governed build cycle. The result is a proof of system, demonstrating an infrastructure that turns locked creative inputs into shippable, broadcast-quality outputs—reliably, repeatably, and without manual intervention.

### 7) Top 3 UI Proof Screens

1.  **Production Workflow / Hub View:** This is the master view. It shows all 10 phases, their status (READY, PENDING, COMPLETE), and the interconnectedness. It’s the visual representation of the entire orchestrated system.
2.  **Episode Breakdown:** This screen proves the system isn’t just executing, it’s *parsing*. It shows that the master script has been broken down into scenes, characters, and line counts, which is the necessary input for automated voice casting and audio production.
3.  **QC Checklist / Export Specs:** This is the final gate. It shows the detailed, technical requirements (loudness, bitrate, file formats) that the system must meet. It proves the output isn’t just creative, it’s *governed* and meets professional standards.

---

## Part 2: Proposed Workflow (Notion + Agent)

This workflow removes you as the bottleneck by using a shared Notion database as the single source of truth for tasks, which an agent can poll and execute automatically.

**Components:**

1.  **Notion Database (“FLOW OS Task Queue”):** A simple database with the following properties:
    - `Task Name` (Title)
    - `Status` (Select: `To Do`, `In Progress`, `Done`, `Error`)
    - `Prompt` (Text: The full, detailed prompt for the task)
    - `Assigned To` (Person: Assign to the Manus agent)
    - `Output` (Text: Agent pastes results/links here)
    - `Last Updated` (Last Edited Time)

2.  **Manus Agent (Scheduled Task):** A recurring task you set up once.
    - **Trigger:** Runs every 15 minutes.
    - **Action:**
        1.  Connect to Notion via API.
        2.  Query the “FLOW OS Task Queue” for any row where `Status` is `To Do` and `Assigned To` is `Manus`.
        3.  If a task is found, update its `Status` to `In Progress`.
        4.  Execute the task exactly as defined in the `Prompt` field.
        5.  Upon completion, paste the results (or links to files) into the `Output` field and change the `Status` to `Done`.
        6.  If an error occurs, paste the error log into `Output` and change `Status` to `Error`.

**How It Works For You:**

- **To assign a task:** You create a new entry in the Notion database, write the prompt, and assign it to me. That’s it. You can do this from your phone, laptop, anywhere you have Notion.
- **To get results:** You check the Notion database. The `Output` field will contain the deliverables.

This keeps you out of the loop entirely. You are no longer the person who has to copy/paste prompts and results. You become a project manager who simply adds tasks to a queue. The agent handles the rest. I can help you set up the Notion database and the initial scheduled task. We would just need to connect your Notion account.
