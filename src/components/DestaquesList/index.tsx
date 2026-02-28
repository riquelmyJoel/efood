import { DestaqueListContainer, ListDestaque, TitleDestaque  } from "./styles";
import type { Produto } from "../../Pages/Home";

import Destaque from "../Destaque";

export type DestaquesListProps = {
    title: string
    produtos?: Produto[]
}

export const formataPreco = (preco = 0) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(preco)
}

const DestaquesList = ({title, produtos}: DestaquesListProps) => {
    const getProdutoTags = (produto:Produto) => {
        const tags = [];

        if (produto.menu.prices.current) {
            tags.push(formataPreco(produto.menu.prices.current))
        }
        return tags
    }
    
    return (
        <DestaqueListContainer>
            <div className="container">
                <TitleDestaque>{title}</TitleDestaque>
                <ListDestaque>
                    {produtos?.map((produto) => (
                        <Destaque 
                            id={0}
                            key={produto.id}
                            category={produto.type}
                            description={produto.description}
                            images={produto.menu.picture}
                            title={produto.menu.name}
                            infos={getProdutoTags(produto)}
                            feedback={produto.feedback}                            
                            />
                    ))}
                </ListDestaque>
            </div>
        </DestaqueListContainer>
    )

}
export default DestaquesList