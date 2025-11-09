import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import ServicesListing from './components/ServicesListing'
import ServiceDetails from './components/ServiceDetails'

function App() {


  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/services" element={<ServicesListing />} />
        <Route path="/service/:id" element={<ServiceDetails />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
