import {
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Explore from './pages/Explore'

import FeaturedDeals from './components/FeaturedDeals'
import PriceHistory from './components/PriceHistory'

function PendingPage({ title }: { title: string }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <p className="mt-3 text-slate-400">
        Funcionalidad en desarrollo.
      </p>

    </section>
  )
}

function App() {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route
          path="explorar"
          element={<Explore />}
        />

        <Route
          path="ofertas"
          element={<FeaturedDeals />}
        />

        <Route
          path="historial"
          element={<PriceHistory />}
        />

        <Route
          path="favoritos"
          element={<PendingPage title="Mis favoritos" />}
        />

        <Route
          path="alertas"
          element={<PendingPage title="Mis alertas" />}
        />

        <Route
          path="configuracion"
          element={<PendingPage title="Configuración" />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Route>

    </Routes>
  )
}

export default App