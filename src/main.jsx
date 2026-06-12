import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ShopContextProvider from './Components/ShopContex/ShopContext.jsx'
import ScrollToTop from './Components/ScrollToTop/ScrollToTop.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop/>
        <ShopContextProvider>
          <App />
        </ShopContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
