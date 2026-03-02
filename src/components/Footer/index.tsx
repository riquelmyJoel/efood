
import { Container, Copyright, FooterSection, Link, Links, SectionTitle } from "./styles"

import facebook from "../../assets/facebook.png"
import twitter from "../../assets/twitter.png"
import instagram from "../../assets/instagram.png"
import logo from "../../assets/logo.png"

const currentYear = new Date().getFullYear()


const Footer = () => (
    <Container>
        <div className="container">
            <FooterSection>
                <img src={logo} alt="logo efood" />
                <Links>
                    <li>
                        <a href="#"><img src={instagram} alt="instagram" /></a>
                    </li>
                    <li>
                        <a href="#"><img src={twitter} alt="instagram" /></a>
                    </li>
                    <li>
                        <a href="#"><img src={facebook} alt="instagram" /></a>
                    </li>
                </Links>
                <SectionTitle>Categorias</SectionTitle>
                <Links>
                    <li><Link href="/categorias/brasileira">Brasileira</Link></li>
                    <li><Link href="/categorias/italiana">Italiana</Link></li>
                    <li><Link href="/categorias/japonesa">Japonesa</Link></li>
                    <li><Link href="/categorias/arabe">Árabe</Link></li>
                    <li><Link href="/categorias/pizzaria">Pizzaria</Link></li>
                    <li><Link href="/categorias/vegana">Vegana</Link></li>
                </Links>
            </FooterSection>
            <FooterSection>
                <SectionTitle>Acesso rápido</SectionTitle>
                <Links>
                    <li><Link href="/">Início</Link></li>
                    <li><Link href="/categories">Categorias</Link></li>
                    <li><Link href="/promocoes">Promoções</Link></li>
                    <li><Link href="/sobre-nos">Sobre nós</Link></li>
                    <li><Link href="/contato">Contato</Link></li>
                </Links>
            </FooterSection>
            <Copyright>
                {currentYear} - &copy; Todos os direitos reservados - Desenvolvido por 
                <a href="https://site-social-six.vercel.app/">Joel Riquelmy</a>
            </Copyright>
        </div>
    </Container>
)

export default Footer
