import { DestaqueContainer, TitleCard, Image, DescriptionCard, Infos } from "./styles"

import Tag from "../Tag"
import Button from "../Button"


type Props = {
    title: string
    category: string
    description: string
    infos: string[]
    images: string
    feedback: number
    id: number
}

const Destaque = ({title, description, infos, images, feedback, category, id}: Props) => {
    const getDescricao = (descricao: string) => {
        if (descricao.length > 95) {
            return descricao.slice(0, 92) + '...'
        }
        return descricao
    }
    
    return (
        <DestaqueContainer to={`/restaurantes/${id}`}>
            <Image src={images} alt={title} />
            <Infos>
                {infos.map((infos) => (
                    <Tag key={infos}>{infos}</Tag>
                ))}
                <Tag>{String(feedback)}</Tag>
                <Tag>{category}</Tag>
            </Infos>
            
            <TitleCard>{title}</TitleCard>
            
            <DescriptionCard>
                {getDescricao(description)}            
            </DescriptionCard>
            
            <Button type={"link"} title={"saiba mais"} to={"/produtos/1"}>
                Saiba mais
            </Button>
        </DestaqueContainer>
    )
}

export default Destaque