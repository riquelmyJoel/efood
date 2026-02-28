import DestaquesList from "../../components/DestaquesList";
import { useEffect, useState } from "react";
import type { Produto } from "../Home";

const Categories = () => {
    const [ProdutoItaliano, setProdutoItaliano] = useState<Produto[]>([])
    const [produtoArabe, setprodutoArabe] = useState<Produto[]>([])
    const [produtoJapones, setprodutoJapones] = useState<Produto[]>([])
    const [produtoBrasileiro, setprodutoBrasileiro] = useState<Produto[]>([])
    const [pizzaria, setPizzaria] = useState<Produto[]>([])
    const [produtoVegano, setprodutoVegano] = useState<Produto[]>([])

    useEffect (() => {
        fetch('https://api-ebac.vercel.app/api/efood/restaurantes/1')
        .then((res) => res.json())
        .then((res) => setProdutoItaliano(res))

        fetch('https://api-ebac.vercel.app/api/efood/restaurantes/2')
        .then((res) => res.json())
        .then((res) => setprodutoArabe(res))

        fetch('https://api-ebac.vercel.app/api/efood/restaurantes/3')
        .then((res) => res.json())
        .then((res) => setprodutoJapones(res))

        fetch('https://api-ebac.vercel.app/api/efood/restaurantes/4')
        .then((res) => res.json())
        .then((res) => setprodutoBrasileiro(res))

        fetch('https://api-ebac.vercel.app/api/efood/restaurantes/5')
        .then((res) => res.json())
        .then((res) => setPizzaria(res))

        fetch('https://api-ebac.vercel.app/api/efood/restaurantes/6')
        .then((res) => res.json())
        .then((res) => setprodutoVegano(res))
    }, [])

    return (
        <>
            <DestaquesList title="Italiana" produtos={ProdutoItaliano} />
            <DestaquesList title="Árabe" produtos={produtoArabe} />
            <DestaquesList title="Japonesa" produtos={produtoJapones} />
            <DestaquesList title="Brasileira" produtos={produtoBrasileiro} />
            <DestaquesList title="Pizzaria" produtos={pizzaria} />
            <DestaquesList title="Vegana" produtos={produtoVegano} />
        </>
    )


}
export default Categories