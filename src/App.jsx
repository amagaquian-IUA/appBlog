
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import './App.css'
import { Navbar } from './components/navigation/navbar'
function App() {

  return (
    <BrowserRouter>
      <div className="bg-slate-900 flex flex-col gap-4 justify-center items-center space-y-4 min-h-screen">
        <Navbar />
        <main className=" ">
          <Routes>
            <Route path="/" element={<Home />} />
           
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
