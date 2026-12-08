import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import Footer from './components/Footer'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'
import Impressum from './pages/Impressum'
import Datenschutz from './pages/Datenschutz'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <>
     <ScrollToTop />
     <Header />
     <main>
     <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/projects/:slug' element={<ProjectDetail />}/>
      <Route path='/impressum' element={<Impressum />}/>
      <Route path='/datenschutz' element={<Datenschutz />}/>
      <Route path='*' element={<NotFound />}/>
     </Routes>
     </main>
     <Footer />
    </>
  )
}

export default App
