# MINEGEN YOUTH Website

Official website for **Mine Generation Youth (MGY)** — a youth mining enterprise from the University of Dar es Salaam, School of Mines and Geosciences, participating in the **Mining for a Brighter Tomorrow (MBT)** programme under the Ministry of Minerals, Tanzania.

Operating Area: **Geita Region, Tanzania**

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Maps:** Leaflet / React Leaflet (OpenStreetMap)
- **Icons:** Lucide React

## Running Locally

Install dependencies (if not already installed):

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

> **Windows PowerShell note:** If PowerShell blocks `npm` with an `npm.ps1 cannot be loaded because running scripts is disabled on this system` error, run:
>
> ```powershell
> npm.cmd run dev
> ```
>
> Or run `npm run dev` from Command Prompt (`cmd.exe`).

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

```bash
npx.cmd tsc --noEmit
npm.cmd run lint
npm.cmd run build
```
