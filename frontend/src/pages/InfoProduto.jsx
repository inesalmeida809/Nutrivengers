
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./InfoProduto.css";

function InfoProduto() {
    const { id } = useParams();

    const [produto, setProduto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function carregarProduto() {
            try {
                setLoading(true);
                setErro("");

                const resposta = await fetch(
                    `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(id)}.json`
                );

                const dados = await resposta.json();

                if (dados.status !== 1) {
                    throw new Error("Produto não encontrado.");
                }

                setProduto(dados.product);
            } catch (error) {
                setErro(error.message);
            } finally {
                setLoading(false);
            }
        }

        carregarProduto();
    }, [id]);

    if (loading) {
        return (
            <div className="info-produto-container">
                <p className="estado-produto">A carregar produto...</p>
            </div>
        );
    }

    if (erro) {
        return (
            <div className="info-produto-container">
                <p className="estado-produto">{erro}</p>
            </div>
        );
    }

    return (
        <div className="info-produto-container">

            <div className="info-produto-card">

                <h1 className="produto-titulo">
                    {produto.product_name || "Produto sem nome"}
                </h1>

                <div className="produto-imagem-container">
                    {produto.image_front_url ? (
                        <img
                            src={produto.image_front_url}
                            alt={produto.product_name || "Produto"}
                            className="produto-imagem"
                        />
                    ) : (
                        <p>Imagem não disponível</p>
                    )}
                </div>

                <div className="produto-informacoes">

                    <div className="produto-info-item">
                        <span>MARCA</span>
                        <p>{produto.brands || "Não disponível"}</p>
                    </div>

                    <div className="produto-info-item">
                        <span>QUANTIDADE</span>
                        <p>{produto.quantity || "Não disponível"}</p>
                    </div>

                    <div className="produto-info-item nutriscore-item">
                        <span>NUTRI-SCORE</span>
                        <p className={`nutriscore-grade grade-${produto.nutriscore_grade || "indisponivel"}`}>
                            {produto.nutriscore_grade?.toUpperCase() || "Não disponível"}
                        </p>
                    </div>

                    <div className="produto-info-item ingredientes-item">
                        <span>INGREDIENTES</span>
                        <p>
                            {produto.ingredients_text || "Não disponíveis"}
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default InfoProduto;
