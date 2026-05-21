import { Link } from "react-router-dom"
import '@styles/Home.scss'

const Home = () => {
    return (
        <>
            <h1>Página home</h1>
            <Link to='/contato'>Contato</Link>
            <Link to='/sobre'>Sobre</Link>
        </>
    )
}
export default Home  