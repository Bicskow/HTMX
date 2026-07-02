# HTMX Training Project

A hands-on HTMX training workspace organized as small, focused exercises.

The project progresses from basic client-side swaps to server-backed forms, loading states, polling, nested requests, SSE, and WebSockets.

## Project Goals

- Learn core HTMX attributes by building tiny examples.
- Understand how server responses shape client behavior.
- Practice progressive enhancement without front-end frameworks.
- Explore real-time patterns with SSE and WebSockets.

## Repository Structure

- `01_01`: Basic HTMX GET and swap modes
- `02_01`: Triggering requests on scroll reveal
- `02_02`: Form POST returning JSON (contrast example)
- `02_04`: Form POST returning HTML (typical HTMX pattern)
- `02_05`: Combining form submit and select-based updates
- `03_01`: Loading indicators with `.htmx-request`
- `03_03`: Animated content swaps
- `03_04`: Polling with `hx-trigger="every ..."`
- `03_05`: Nested HTMX interactions (request from server-rendered markup)
- `04_01`: Server-Sent Events (SSE) with HTMX extension
- `04_02`: WebSockets with HTMX extension
- `04_03`: Advanced trigger modifiers (`mouseenter once`) and transition swap
- `notes/`: Short reference notes (for example, HTMX installation)

## Prerequisites

- Node.js 18+ (recommended)
- A modern browser (Chrome, Edge, Firefox)

## Quick Start

### 1) Static examples (no server)

Open these files directly in your browser:

- `01_01/index.html`
- `02_01/index-hx-trigger.html`

### 2) Server-backed examples

Most folders use a local Node server on port 3000.

From a lesson folder, run:

```bash
node server.js
```

Then open:

```text
http://localhost:3000
```

### 3) WebSocket lessons (`04_02`, `04_03`)

These include a local dependency (`ws`). If dependencies are not installed:

```bash
npm install
npm start
```

## Exercise Guide

## 01_01 - Basic GET and Swap

What you learn:

- `hx-get` to fetch external HTML
- `hx-target` to choose where content is injected
- `hx-swap` modes:
  - `innerHTML` replaces content
  - `beforeend` appends content

How to run:

- Open `01_01/index.html` in your browser.

## 02_01 - Trigger on Reveal

What you learn:

- `hx-trigger="revealed"` to fire when the element enters the viewport
- Lazy-loading content while scrolling

How to run:

- Open `02_01/index-hx-trigger.html` and scroll down.

## 02_02 - Form POST Returning JSON

What you learn:

- `hx-post` with form submit
- Why response format matters for HTMX rendering

Behavior note:

- Server responds with JSON (`application/json`), so HTMX does not treat it as HTML fragment rendering.
- This is useful as a contrast with the next lesson.

How to run:

```bash
cd 02_02
node server.js
```

## 02_04 - Form POST Returning HTML

What you learn:

- Typical HTMX form flow: submit form and receive HTML fragment
- `hx-target` + `hx-swap="innerHTML"` for direct DOM updates

How to run:

```bash
cd 02_04
node server.js
```

## 02_05 - Multiple Triggers in One Form

What you learn:

- `hx-post` on the form submit
- `hx-get` on a `<select>` for immediate style/preview updates
- `hx-swap="outerHTML"` to replace a wrapper element

How to run:

```bash
cd 02_05
node server.js
```

## 03_01 - Loading State and Request UX

What you learn:

- HTMX adds `.htmx-request` during requests
- CSS can reveal a loading indicator while a request is in-flight

How to run:

```bash
cd 03_01
node server.js
```

## 03_03 - Animated Response Content

What you learn:

- Server returns markup with animation classes
- `hx-swap="innerHTML"` plus CSS keyframes for smooth reveal

How to run:

```bash
cd 03_03
node server.js
```

## 03_04 - Polling Every N Seconds

What you learn:

- `hx-trigger="every 2s"` for periodic refresh
- Polling can replace manual click behavior if click is not included

How to run:

```bash
cd 03_04
node server.js
```

Tip:

- To support both periodic polling and click in one element, use:
  - `hx-trigger="every 2s, click"`

## 03_05 - Nested HTMX Interactions

What you learn:

- Server can return HTML that contains new HTMX attributes
- Follow-up requests can be attached to dynamically injected content

How to run:

```bash
cd 03_05
node server.js
```

## 04_01 - SSE (Server-Sent Events)

What you learn:

- `hx-ext="sse"`, `sse-connect`, and `sse-swap`
- Streaming updates over a long-lived HTTP response

How to run:

```bash
cd 04_01
node server.js
```

## 04_02 - WebSockets (Bidirectional)

What you learn:

- `hx-ext="ws"`, `ws-connect`, `ws-send`
- Replacing DOM elements by sending HTML fragments with matching IDs

How to run:

```bash
cd 04_02
npm install
npm start
```

## 04_03 - Advanced Trigger Modifiers

What you learn:

- `hx-trigger="mouseenter once"` to fire one time on first hover
- `hx-swap="outerHTML transition:true"` for smooth replacement

How to run:

```bash
cd 04_03
npm install
npm start
```

## Common Pitfalls

- Running HTML with Node directly will fail:
  - `node index.html` is not valid for these exercises.
  - Use `node server.js` for server-based lessons.
- Response type mismatch:
  - HTMX swaps HTML fragments into the DOM.
  - If the server sends JSON, you must either parse it yourself or return HTML instead.
- Port conflicts:
  - Each server uses port 3000. Run one lesson server at a time.

## Suggested Learning Path

1. `01_01` and `02_01` (core client-side behavior)
2. `02_02`, `02_04`, `02_05` (form and response patterns)
3. `03_01`, `03_03`, `03_04`, `03_05` (UX and advanced request flows)
4. `04_01`, `04_02`, `04_03` (real-time communication)

## Extra Notes

- HTMX is loaded from CDN (`https://unpkg.com/htmx.org@2.0.2`) in these examples.
- SSE and WebSocket exercises load additional HTMX extension scripts.
- See `notes/installing-htmx.md` for a minimal setup refresher.
