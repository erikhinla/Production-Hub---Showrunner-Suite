# Production Hub — Showrunner Suite

**FLOW Agent OS · ONE-Shot Atomic Build Mode · TransformBy10X**

---

> This repository is not a show promotion. It is a **proof of system** — a live case study demonstrating that AI-native infrastructure can produce finished, broadcast-quality creative output end-to-end. The show is evidence. The infrastructure is the product.

---

## What This Is

**The Passenger Doesn't Speak (TPDS)** is a 4-episode psychological audio thriller produced entirely through the FLOW Agent OS pipeline. Every phase — voice casting, sound design, pacing, editing, and release — was orchestrated through the same infrastructure principles used in enterprise AI systems.

This repository contains all production assets, specifications, web deliverables, and infrastructure configurations generated during that process.

---

## Repository Structure

```
Production-Hub---Showrunner-Suite/
│
├── production-bible/          # Canon-locked source documents
│   ├── TPDS_Production_Bible_4-Episode.md
│   └── TPDS_Production_Bible_extracted.txt
│
├── spec/                      # Workflow spec, vocabulary lock, claims audit
│   └── spec_lock_and_workflow.md
│
├── audio/
│   └── teasers/               # ElevenLabs-generated character voice clips
│       ├── tpds_teaser_01_narrator.mp3   (Smith voice — flat, documentary-neutral)
│       ├── tpds_teaser_02_amaya.mp3      (Angela voice — confused-but-calm)
│       └── tpds_teaser_03_architect.mp3  (Architect — 75-85% speed, barely non-human)
│
├── trailers/                  # FFmpeg-assembled trailers with audio + text overlays
│   ├── TPDS_Trailer_A_Show.mp4          (85s — narrative arc, show trailer)
│   └── TPDS_Trailer_B_ProofOfSystem.mp4 (70s — infrastructure-first story)
│
├── posters/                   # System proof posters (PNG, 70% opacity overlays)
│   ├── poster_01_ep01.png
│   ├── poster_02_inventory.png
│   ├── poster_03_architect.png
│   ├── poster_04_system.png
│   ├── poster_05_narrator.png
│   └── poster_06_passenger.png
│
├── assets/                    # Canon hub assets (characters, episodes, themes)
│   ├── characters/            # 6 character PNGs
│   ├── episodes/              # 4 episode art PNGs
│   ├── themes/                # 3 theme art PNGs
│   └── ui/                    # Production Hub UI screenshots
│
├── web/
│   ├── flow-os-guide/         # React + Vite interactive workflow guide (full source)
│   ├── promo-page/            # Standalone HTML proof-of-system promo page
│   └── audio-embed/           # Standalone HTML audio teaser embed
│
└── infrastructure/
    ├── docker/                # FLOW Agent OS 2-stack Docker Compose configs
    └── portainer/             # Portainer stack deployment files
```

---

## The 10-Phase Pipeline

| Phase | Name | Description |
| :---: | :--- | :--- |
| 01 | Canon Lock | Production bible finalized, characters locked, no retcons |
| 02 | Voice Casting | ElevenLabs voice IDs selected per character profile |
| 03 | Script Atomization | Scripts broken into atomic prompt units |
| 04 | Audio Generation | Per-line generation with stability/similarity tuning |
| 05 | Sound Design | SFX layer implementation (no music embedding) |
| 06 | Assembly | FFmpeg-based edit assembly, normalization, text overlays |
| 07 | QA Pass | Claims audit, vocabulary lock check, spec compliance |
| 08 | Asset Generation | Posters, trailers, web embeds |
| 09 | Web Deployment | Promo page, FLOW OS guide, audio embed |
| 10 | Release | Distribution-ready output package |

---

## Vocabulary Lock

**Allowed:** orchestrated, implemented, assembled, generated, structured, systematic, pipeline, workflow, phase, output, canon, atomic

**Forbidden:** scored, composed, directed, filmed, shot, produced (as creative credit), AI-written (implies no human), fully automated, perfect, broadcast-quality (unverified)

See `spec/spec_lock_and_workflow.md` for the full claims audit.

---

## Infrastructure

The FLOW Agent OS runs on a 2-stack Docker architecture. See `infrastructure/docker/` for deployment files.

**Stack 1 — Core Services:** Portainer, Traefik reverse proxy, Redis, PostgreSQL  
**Stack 2 — Agent Layer:** OpenClaw orchestrator, 4 Grok agents (analysis, content, recommendations, support), ElevenLabs proxy, webhook handler

---

## Voice IDs (ElevenLabs)

| Character | Voice | ID |
| :--- | :--- | :--- |
| Narrator (Smith) | Flat, logical, documentary-neutral | `TmNe0cCqkZBMwPWOd3RD` |
| Amaya Navarro | Angela — confused-but-calm | *(library default)* |
| The Architect | Architect — 75–85% speed, barely non-human | `kqVT88a5QfII1HNAEPTJ` |

---

## Status

- [x] Production Bible — CanonLocked (Feb 22, post-Saturians removal)
- [x] Audio teasers — 3 clips generated (v2)
- [x] Trailers — Version A (show) + Version B (proof of system)
- [x] Posters — 6 system proof posters
- [x] Web — FLOW OS guide, promo page, audio embed
- [x] Infrastructure — Docker + Portainer 2-stack configs
- [ ] Episode audio — full 4-episode assembly (in pipeline)
- [ ] Distribution — pending launch date

**Launch target:** April 3 (Good Friday)

---

*TransformBy10X · FLOW Agent OS · ONE-Shot Atomic Build Mode*
