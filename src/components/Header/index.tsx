import { Link } from "react-router-dom";
import { Header, Cart, LinkItem, Links } from "./styles";
import logo from "../../assets/logo.png";
import carrinho from '../../assets/carrinho.png'

const HeaderComponent = () => (
    <Header>
        <div>
            <Link to="/"> <img src={logo} alt="logo" /></Link>
            
            <nav>
                <Links>
                    <LinkItem>
                        <Link to="/categories">Categorias</Link>
                    </LinkItem>
                    <LinkItem>
                        <Link to="/novidades">Novidades</Link>
                    </LinkItem>
                    <LinkItem>
                        <Link to="/promocoes">Promoções</Link> 
                    </LinkItem>
                </Links>
            </nav>
        </div>
        <div>
            <Cart href="#">
                0
                <img src={carrinho} alt="Carrinho de compras" />
            </Cart>
        </div>
    </Header>
)

export default HeaderComponent