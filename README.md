# Birthday Surprise Webpage

An interactive, responsive, and playful birthday surprise letter page.

## Features
- **Escaping Surprise Button**: A playful button that runs away from the cursor/touch for 30 seconds before unlocking!
- **Floating Balloons with Threads**: Custom styled backdrop with rising balloons and high-visibility strings.
- **Interactive Letter & Gallery**: A personal scrollable birthday note and photo gallery.

## Run Locally
1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Build the project:
   ```bash
   $env:PORT="5173"; $env:BASE_PATH="/"; pnpm run build
   ```
3. Run in development mode:
   ```bash
   $env:PORT="5173"; $env:BASE_PATH="/"; pnpm --filter @workspace/lasya-birthday dev
   ```
