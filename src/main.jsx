import { createRoot } from 'react-dom/client'
import { StoreProvider } from './context/StoreContext.jsx'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
//import 'sweetalert2/dist/sweetalert2.min.css'
import 'sweetalert2/themes/bootstrap-5.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StoreProvider>
    <App />
  </StoreProvider>
)
