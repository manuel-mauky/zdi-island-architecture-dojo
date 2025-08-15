import { defineConfig } from "astro/config"

import react from "@astrojs/react"

export default defineConfig({
  site: "https://your-product-landing-page.com",
  integrations: [react()],
})
