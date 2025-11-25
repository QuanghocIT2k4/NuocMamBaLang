import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductCategory from './pages/ProductCategory'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/san-pham/:slug" element={<ProductCategory />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
