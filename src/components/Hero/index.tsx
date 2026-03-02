import { BannerHero, Infos } from './styles'
import type { Produto } from '../../Pages/Home';
import Button from '../Button'
import { formataPreco } from '../DestaquesList';
import Tag from '../Tag'

type Props = {
    produto: Produto
}

    const Hero = ({produto} : Props) => <BannerHero style={{ backgroundImage: `url(${produto.menu[0].picture})`}}>
    <div className="container">
        <div>
            <Tag>{produto.type}</Tag>
            <Tag>{produto.menu[0].portion}</Tag>
        </div>

        <Infos>
            <h2>{produto.name}</h2>
            <p>
                
                {produto.menu[0].prices.current && (
                    
                    <> por apenas {formataPreco(produto?.menu[0].prices.current)} </>
                )}
            </p>
                {produto.menu[0].prices.current && (
                    <Button type={'button'} title={'adicione ao carrinho'}>
                        Adicione ao carrinho
                    </Button>
                    
                )}
        </Infos>
    </div>
</BannerHero>

export default Hero