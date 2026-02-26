import { DestaqueContainer, TitleCard, Image, DescriptionCard, Infos } from "./styles"

import Tag from "../Tag"
import Button from "../Button"


type Props = {
    title: string
    category: string
    description: string
    infos: string[]
    images: string
    quality: number | string
}

const Destaque = ({title, description, infos, images, quality}: Props) => (
    <DestaqueContainer>
        <Image src={images} alt={title} />
        <Infos>
            {infos.map((info) => (
                <Tag key={info}>{info}</Tag>
            ))}
            <Tag>{String(quality)}</Tag>
        </Infos>
        <TitleCard>{title}</TitleCard>
        
        <DescriptionCard>
            {description}            
        </DescriptionCard>
        
        <Button type={"link"} title={"saiba mais"} to={"/produtos/1"}>
            Saiba mais
        </Button>
    </DestaqueContainer>
)

export default Destaque