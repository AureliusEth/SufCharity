import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './routes/AppLayout.tsx'
import Home from './routes/Home.tsx'
import About from './routes/About.tsx'
import Programs from './routes/Programs.tsx'
import Impact from './routes/Impact.tsx'
import Gallery from './routes/Gallery.tsx'
import Donate from './routes/Donate.tsx'
import Contact from './routes/Contact.tsx'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/programs', element: <Programs /> },
      { path: '/impact', element: <Impact /> },
      { path: '/gallery', element: <Gallery /> },
      { path: '/donate', element: <Donate /> },
      { path: '/contact', element: <Contact /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
