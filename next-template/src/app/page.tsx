import { InteractiveReactComponent } from "@/app/_components/InteractiveReactComponent"
import { StaticReactComponent } from "@/app/_components/StaticReactComponent"

export default function Home() {
  return <>
    <section>
      <h2>About the Product</h2>
      <p>This is a static description of the fictional product. Highlight features, benefits, and value propositions
        here.</p>
    </section>
    <section>
      <h2>Dynamic Content Placeholder</h2>
      <div id="island-placeholder">
        <InteractiveReactComponent />
      </div>
      <br />
      <div id="island-placeholder">
        <StaticReactComponent />
      </div>
    </section>
  </>
}
