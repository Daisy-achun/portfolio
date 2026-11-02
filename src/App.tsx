import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from '@/app/routes'
import { Nav, ScrollToHash } from '@/components/layout'

export default function App() {
  return (
    <BrowserRouter>
      <div className="site">
        <ScrollToHash />
        <Nav />
        <main>
          <AppRoutes />
        </main>
      </div>
    </BrowserRouter>
  )
}
