import DestaquesList from "../../components/DestaquesList";
import { useEffect, useState } from "react";

export interface GalleryItem {
    type: 'image' | 'video'
    url: string
}

export type Produto = {
    id: number
    name: string
    description: string
    type: string
    feedback: number
    destacado: true

    
    menu: {
        id: number
        picture: string
            prices: {
            current: number
        }
        name: string
        description: string
        portion: string
    }[]
}


const Home = () => {
    const [destaque, setDestaque] = useState<Produto[]>([])

    useEffect(() => {
        fetch('https://api-ebac.vercel.app/api/efood/restaurantes')
        .then(res => res.json())
        .then(res => setDestaque(res))
    }, [])

    return (
    <>
        <DestaquesList title="Em destaque" produtos={destaque} />
    </>
)
}

export default Home