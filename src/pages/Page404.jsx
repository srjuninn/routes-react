import '@styles/Page404.scss'
import BackArrow from '@images/BackArrowImage'
import error404 from '@images/error404.png'
import Logotype from '../assets/images/Logotype'
import { Link } from 'react-router-dom'

export const Page404 = () => {
    return (
        <>
            <header>
                <Logotype />
                <nav>
                    <ul>
                        <li><Link to='/'>Home</Link></li>
                        <li><Link to='/Page404'>Contato</Link></li>
                        <li><Link to='/Page404'>Sobre</Link></li>
                    </ul>
                </nav>
            </header>
            <main>
                <div className="mainContent">
                    <h1>404 Page not fount<span> ilustration pack</span></h1>
                    <div className="buttonWrap">
                        <div className="arrowBack"><Link to='/'><BackArrow /></Link></div>
                        <div className="backButton"><Link to='/'>BACK TO HOME PAGE</Link></div>
                    </div>
                </div>
                <aside><img src={error404} alt="robozinho de erro todo quebrado indicando que a página está errada" /></aside>
            </main>
        </>
    )
}
export default Page404