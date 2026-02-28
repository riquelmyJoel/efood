import { Routes, Route }from 'react-router-dom'


import Categories from '../Pages/Categories'
import Home from '../Pages/Home'



const Rotas = () => (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/restarantes/:id" element={<Categories />} />
    </Routes>
)

export default Rotas