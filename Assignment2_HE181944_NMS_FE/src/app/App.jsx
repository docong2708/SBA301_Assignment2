import { useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import routes from './routes/routes'
function App() {
  const [count, setCount] = useState(0)

  return (
    <RouterProvider router={routes} />
  )
}

export default App
