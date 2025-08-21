"use client"

import { useState } from "react"

export function InteractiveReactComponent() {
  console.log("hello from dynamic react component")

  const [count, setCount] = useState(0)

  return (
    <div className="dynamic-island">
      <p>Hello from React. I'm a dynamic component, rendered on the client!</p>
      Counter: {count}
      <div>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button>
      </div>
    </div>
  )
}
