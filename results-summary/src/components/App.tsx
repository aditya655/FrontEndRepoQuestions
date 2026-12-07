import { useState } from 'react'
import data from '../../data.json'

import './App.css'

function App() {
  const [results] = useState(data)

  return (
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>results-summary</title>
    </head>
    <body>
      <main>
        <div id="root"></div>
        <script type="module" src="/src/main.tsx"></script>
      </main>
    </body>
  </html>
  )
}
export default App
