# Island Architecture Astro Template

This is a starter template for building landing pages with [Astro](https://astro.build/) using the Island architecture
pattern.

## Features

- Static landing page content for a fictional product
- Clear placeholders for dynamic (island) components
- Example dynamic island component in `src/components/IslandExample.astro`

## Usage

1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the development server:
   ```sh
   npm run dev
   ```
3. Replace the static content and island placeholders in `src/pages/index.astro` with your own content and dynamic
   components.
4. Add or modify island components in `src/components/` and hydrate them using Astro's `client:*` directives.

## Example: Using an Island Component

In `src/pages/index.astro`:

```astro
---
import IslandExample from '../components/IslandExample.astro';
---
<IslandExample client:load />
```

## Learn More

- [Astro Documentation](https://docs.astro.build/)
- [Islands Architecture](https://docs.astro.build/en/concepts/islands/)
