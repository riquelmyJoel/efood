class Produto {
    category: string
    description: string
    image: string
    infos: string[]
    title: string
    id: number
    quality?: number | string

    constructor(
        id:number, 
        title: string, description: string, 
        category: string, infos: string[],
        image: string, quality: number | string) 
        {

            this.id = id
            this.title = title
            this.description = description
            this.category = category
            this.image = image
            this.infos = infos
            this.quality = quality
        }
}

export default Produto