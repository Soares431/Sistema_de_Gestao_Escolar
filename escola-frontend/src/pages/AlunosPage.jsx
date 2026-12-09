import { useEffect, useState } from "react";
import axios from "axios";
import AlunoForm from "../components/AlunoForm";
import AlunoTurmasSelector from "../components/AlunoTurmasSelector";

function AlunosPages() {
    const [alunos, setAlunos] = useState([]);
    const [alunoEditando, setAlunoEditando] = useState(null);
    const [alunoGerenciandoTurmas, setAlunoGerenciandoTurmas] = useState(null);
    const [mostrarTurmas, setMostrarTurmas] = useState(false);

    function carregarAlunos() {
        axios.get('http://localhost:8080/alunos')
            .then(response => setAlunos(response.data))
            .catch(error => console.error('Erro ao buscar alunos:', error));
    }

    useEffect(() => {
        carregarAlunos();
    }, []);

    function handleSalvo(alunoSalvo) {
        if (alunoEditando) {
            setAlunos(alunos.map(a => a.matricula === alunoSalvo.matricula ? alunoSalvo : a));
            setAlunoEditando(null);
        } else {
            setAlunos([...alunos, alunoSalvo]);
        }
    }

    function handleDeletar(matricula) {
        if (!window.confirm('Tem certeza que deseja excluir esse aluno?')) {
            return;
        }
        axios.delete(`http://localhost:8080/alunos/${matricula}`)
            .then(() => {
                setAlunos(alunos.filter(a => a.matricula !== matricula));
            })
            .catch(error => {
                console.error('Erro ao deletar aluno:', error);
                alert('Não foi possível excluir o aluno.');
            });
    }

    function VinculoAlterado(matricula) {
        axios.get(`http://localhost:8080/alunos/${matricula}`)
            .then(response => {
                setAlunoGerenciandoTurmas(response.data);
                // setAlunos(alunos.map(a => a.matricula === matricula ? response.data : a));
                const alunosCopia = [...alunos];
                for(let i = 0; i < alunosCopia.length; i++){
                    if(alunosCopia[i].matricula === matricula){
                        alunosCopia[i] = response.data;
                        break;
                    }
                }

                setAlunos(alunosCopia);
            })
            .catch(error => console.error("Erro ao atualizar a turma"));
    }

    return (
        <div>
            <h3>Alunos cadastrados</h3>
            <ul>
                {alunos.map(aluno => (
                    <li key={aluno.matricula}>
                        <p >ID {aluno.matricula} - {aluno.nome} — {aluno.serie} <br /></p>
                        <button onClick={() => setAlunoEditando(aluno)} style={{ marginLeft: '4px' }}>
                            Editar
                        </button>
                        <button onClick={() => handleDeletar(aluno.matricula)} style={{ marginLeft: '4px' }}>
                            Excluir
                        </button>
                        <button onClick={() => setAlunoGerenciandoTurmas(aluno)} style={{ marginLeft: '4px' }}>
                            Gerenciar Turmas
                        </button>
                    </li>


                ))}
            </ul>
            <hr style={{ marginLeft: "4px" }}></hr>
            <AlunoForm
                alunoEditando={alunoEditando}
                onSalvo={handleSalvo}
                onCancelar={() => setAlunoEditando(null)}
            />

            {alunoGerenciandoTurmas && (
                <div style={{ marginTop: '15px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
                    <AlunoTurmasSelector
                        aluno={alunoGerenciandoTurmas}
                        onVinculoAlterado={() => VinculoAlterado(alunoGerenciandoTurmas.matricula)}
                        OnCancel={() => setAlunoGerenciandoTurmas(null)}
                    />
                </div>
            )}


        </div>
    );

};

export default AlunosPages;