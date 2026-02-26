import { DestaqueListContainer, ListDestaque, TitleDestaque  } from "./styles";

import Produto from "../../models/Produtos";
import Destaque from "../Destaque";

export type DestaquesListProps = {
    title: string
    produtos?: Produto[]
}

const DestaquesList = ({title, produtos}: DestaquesListProps) => (
    <DestaqueListContainer>
        <div className="container">
            <TitleDestaque>{title}</TitleDestaque>
            <ListDestaque>
                {produtos?.map((produto) => (
                    <Destaque 
                        key={produto.id}
                        category={produto.category}
                        description={produto.description}
                        images={produto.image}
                        title={produto.title}
                        infos={produto.infos}  
                        quality={produto.quality || ''}
                        />
                ))}
            </ListDestaque>
        </div>
    </DestaqueListContainer>
)

export default DestaquesList