import { BrowserRouter }from 'react-router-dom'

import HeaderComponet from './components/Header'
import { GlobalStyle } from './styles'
import Rotas from './Pages/routers'
import Footer from './components/Footer'

function App() {

  return (
    <BrowserRouter>
      <GlobalStyle />
      <div className="container">
        <HeaderComponet />
        
      </div>
      <Rotas />
      <Footer />
    </BrowserRouter>
  )
}

export default App
