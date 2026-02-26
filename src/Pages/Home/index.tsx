import DestaquesList from "../../components/DestaquesList";
import japonesaImg from "../../assets/japonesa.png";

const promocoes = [
    {
        id: 1,
        title: 'Hioki Sushi',
        description: 'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida.Experimente o Japão sem sair do lar com nosso delivery!',
        category: 'Japonesa',
        image: japonesaImg,
        infos: ['Japonesa', 'mais vendido'],
        quality: '4.9'
    },
    {
        id: 2,
        title: 'Hioki Sushi',
        description: 'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida.Experimente o Japão sem sair do lar com nosso delivery!',
        category: 'Japonesa',
        image: japonesaImg,
        infos: ['Japonesa', 'mais vendido'],
        quality: '4.9'
    },
    {
        id: 3,
        title: 'Hioki Sushi',
        description: 'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida.Experimente o Japão sem sair do lar com nosso delivery!',
        category: 'Japonesa',
        image: japonesaImg,
        infos: ['Japonesa', 'mais vendido'],
        quality: '4.9'
    },
    {
        id: 4,
        title: 'Hioki Sushi',
        description: 'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida.Experimente o Japão sem sair do lar com nosso delivery!',
        category: 'Japonesa',
        image: japonesaImg,
        infos: ['Japonesa', 'mais vendido'],
        quality: '4.9'
    }
]

const Home = () => (
    <>
        <DestaquesList title="Em destaque" produtos={promocoes} />
    </>
)

export default Home