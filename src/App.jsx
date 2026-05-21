import '@styles/App.scss'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '@pages/Home'
import Sobre from '@pages/Sobre'
import Contato from '@pages/Contato'
import Page404 from '@pages/Page404'

function App() {

  return (
    // componente pai que armazena todas as rotas
    <BrowserRouter>
    {/* lista de rotas */}
      <Routes>
        {/* rotas no singular */}
        <Route path='/' element={<Home/>} />
        {/* rotas no singular */}
        <Route path='/sobre' element={<Sobre/>} />
        {/* rotas no singular */}
        <Route path='/contato' element={<Contato/> }/>
        {/* rotas no singular */}
        <Route path='*' element={<Page404/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
