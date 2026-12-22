---
title: Why Your Voice Assistant History Should Live on Your Phone
description: Thoughts on keeping conversations local, letting people try an assistant without creating an account, and where the honest line sits between on-device and cloud processing.
date: 2026-12-20
updated: 2026-12-22
slug: open-source-voice-assistants-privacy
---

People talk to a voice assistant differently than they type into a search bar. You ramble through half-formed work notes in the car, ask health questions while making dinner, or snap a photo of a letter sitting on your desk. Yet almost every mobile AI app insists on two things before you even ask your first question: create an account, and sync every conversation into a cloud dashboard.

We built Strawberry around a simpler idea: your everyday voice log belongs on your phone, the client code should be open source so anyone can inspect it, and you shouldn't have to hand over an email address just to see if an assistant works well on your hardware.

## Three practical defaults in Strawberry

- **Works without logging in:** Install the app and you can start talking, run local phone actions, and ask questions about photos immediately. Here is what's included in [Guest Mode without an account](/voice-assistant-without-login).
- **Local history, encrypted requests:** Your chat history, saved memories, and attached photos stay stored locally on your Android device. Voice and AI requests still go over encrypted connections to generate replies, and your chats aren't used for ad targeting.
- **No passive always-listening wake word:** Strawberry only opens the microphone when you explicitly trigger it — via the power button, Home widget, Quick Settings tile, or an active turn in Car Mode.

## Being honest about local vs. cloud

Fully on-device models on phones are getting better every year, and it's exciting to watch. Still, for real multi-turn reasoning, natural streaming voices, and live web search, cloud inference currently gives much better spoken answers. Rather than pretending everything runs offline, we try to draw a clean, honest boundary:

- Run deterministic phone actions — timers, alarms, Google Maps directions, media controls, and app launches — **locally on Android**.
- Fall back to your phone's **offline speech engine** automatically whenever mobile data drops.
- Keep **chat history, memories, and search on your device**, keep signing in optional, and offer [Strawberry Pro](/pro) (€4.99/month) for people who use it heavily and want higher streaming voice limits, stronger models, and live web search.

If you're comparing Android options, we wrote straightforward breakdowns of [Strawberry vs Gemini Live](/alternatives/strawberry-vs-gemini-live) and [Strawberry vs Google Assistant](/alternatives/strawberry-vs-google-assistant), and our [Privacy Policy](/privacy) lays out the details in plain language.
