import { useEffect, useState } from "react";

import ListaAlunos from "../components/listarAluno/ListarAluno";
import {listarAlunos, criarAluno, atualizarAluno, excluirAluno } from "../services/alunoService";
import ListarAlunos from "../components/listarAluno/ListarAluno";

export default function AlunosPage(){
    const [alunos, setAlunos] = useState([]);
    const [alunoEmEdicao, setAlunoEmEdicao] = useState(null);

    async function carregarAlunos() {
        try {
            const response = await listarAlunos();
            setAlunos(response.data.alunos);
        }catch (error){
            console.error("Erro ao carregar alunos:" ,error.menssage)
        }
    }
    useEffect(()=> {
        carregarAlunos();
    }, []);
    
    return (
        <>
            <ListarAlunos
                alunos={alunos}/>
        </>
    )

    
}