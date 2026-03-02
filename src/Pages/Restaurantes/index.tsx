import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Hero from '../../components/Hero'
import Gallery from '../../components/Gallery'
import Section from '../../components/Section'
import type { Produto } from '../Home'


const Product = () => {
    const { id } = useParams ()

    const [produto, setProduto] = useState<Produto>()

    useEffect(() => {
        fetch(`https://api-ebac.vercel.app/api/efood/restaurantes${id}`)
        .then(res => res.json())
        .then(res => setProduto(res))
    }, [id])

    if (!produto) {
        return <h3>Caregando...</h3>
    }
    
    return (
        <>
            <Hero produto={produto}/>
            <Section title={'Sobre'} background={'primary'}>
                <p>
                    {produto.description}
                </p>
            </Section>
            <Section title={'Detalhes'} background={'secondary'} >
                <p>
                    <b>Tipo:</b> {produto.type} <br />
                    <b>Feedback:</b> {produto.feedback} <br />
                    <b>Porção</b> {produto.menu[0]?.portion}
                </p>
            </Section>
            <Gallery defaultCover={produto.menu[0]?.picture} name={produto.name} items={produto.menu.map((m) => ({
                type: "image", url: m.picture
            }))} />
        </>
    )
}

export default Product