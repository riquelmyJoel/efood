import DestaquesList from "../../components/DestaquesList";
import japonesaImg from "../../assets/japonesa.png";
import italianaImg from "../../assets/italiana.png";
import tipica from "../../assets/tipica.png"

const italiana = [
    {
        id: 1,
        title: 'La Dolce Vita Trattoria',
        description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!',
        category: 'Italiana',
        image: italianaImg,
        infos: ['Italiana', 'R$ 20,00'],
        quality: '4.9'
    },
    {
        id: 2,
        title: 'La Dolce Vita Trattoria',
        description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!',
        category: 'Italiana',
        image: italianaImg,
        infos: ['Italiana', 'R$ 35,00'],
        quality: '4.9'
    }
]

const japonesa = [
    {
        id: 3,
        title: 'Hioki Sushi',
        description: 'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida.Experimente o Japão sem sair do lar com nosso delivery!',
        category: 'Japonesa',
        image: japonesaImg,
        infos: ['Japonesa', 'R$ 40,00'],
        quality: '4.9'
    },
    {
        id: 4,
        title: 'Hioki Sushi',
        description: 'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida.Experimente o Japão sem sair do lar com nosso delivery!',
        category: 'Japonesa',
        image: japonesaImg,
        infos: ['Japonesa', 'R$ 40,00'],
        quality: '4.9'
    }
]

const tipicas = [
    {
        id: 5,
        title: 'Acarajé',
        description: 'O acarajé é um prato típico da Bahia feito com massa de feijão-fradinho descascado, moldada em bolinhos e frita em azeite de dendê. Crocante por fora e macio por dentro, geralmente é aberto e recheado com vatapá, camarão seco, salada e pimenta, sendo um dos maiores símbolos da culinária afro-brasileira.',
        category: 'Típica',
        image: tipica,
        infos: ['Brasileira', 'R$ 45,00'],
        quality: '4.9'
    },
    {
        id: 6,
        title: 'Acarajé',
        description: 'O acarajé é um prato típico da Bahia feito com massa de feijão-fradinho descascado, moldada em bolinhos e frita em azeite de dendê. Crocante por fora e macio por dentro, geralmente é aberto e recheado com vatapá, camarão seco, salada e pimenta, sendo um dos maiores símbolos da culinária afro-brasileira.',
        category: 'Tipica',
        image: tipica,
        infos: ['Baiana', 'R$ 20,00'],
        quality: '4.9'
    }
]

const Categories = () => (
    <>
        <DestaquesList title="Italiana" produtos={italiana} />
        <DestaquesList title="Japonesa" produtos={japonesa} />
        <DestaquesList title="Típica" produtos={tipicas} />
    </>
)

export default Categories