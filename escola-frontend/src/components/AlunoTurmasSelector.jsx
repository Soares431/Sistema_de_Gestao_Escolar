import { useState, useEffect } from 'react';
import axios from 'axios';

function AlunoTurmasSelector({ aluno, onVinculoAlterado, OnCancel }) {
    const [textoBusca, setTextoBusca] = useState('');
    const [todasTurmas, setTodasTurmas] = useState([]);

    const turmasDoAluno = aluno?.turmas || [];

    const turmasFiltradas = todasTurmas.filter(turma =>
        turma.nome.toLowerCase().includes(textoBusca.toLowerCase())
    );


    function carregarTodasTurmas() {
        axios.get('http://localhost:8080/turmas')
            .then(response => setTodasTurmas(response.data))
            .catch(error => console.error('Erro ao buscar Turmas:', error));
    }

    function handleToggleTurma(turma, jaVinculada) {

        const matricula = aluno.matricula;
        const codTurma = turma.codTurma;

        if (jaVinculada) {
            axios.delete(`http://localhost:8080/alunos/${matricula}/turmas/${codTurma}`)
                .then(() => {
                    if (onVinculoAlterado) onVinculoAlterado();
                })
                .catch(error => console.error('Erro ao desvincular turma: ', error))
        }
        else {
            axios.put(`http://localhost:8080/alunos/${matricula}/turmas/${codTurma}`)
                .then(() => {
                    if (onVinculoAlterado) onVinculoAlterado();
                })
                .catch(error => console.error('Erro ao vincular turma:', error));
        }
    }

    useEffect(() => {
        carregarTodasTurmas();
    }, []);


    return (
        <div>
            <label>Buscar Turmas </label> <b />
            <input
                type="text"
                placeholder='Digite a sua turma'
                value={textoBusca}
                onChange={(e) => setTextoBusca(e.target.value)}
            />

            {aluno && (
                <button type="button" onClick={OnCancel} style={{ marginLeft: '8px' }}> X </button>
            )}

            <ul style={{ listStyle: 'none', paddingLeft: 0, textAlign: 'left' }}>
                {turmasFiltradas.map(turma => {
                    const jaVinculada = turmasDoAluno.some(t => t.codTurma === turma.codTurma);

                    return (
                        <li key={turma.codTurma} style={{ marginBottom: '8px' }}>
                            <label style={{ cursor: 'pointer' }}>
                                {/* 3. Input auto-fechável com a lógica do onChange */}
                                <input
                                    type="checkbox"
                                    checked={jaVinculada}
                                    onChange={() => handleToggleTurma(turma, jaVinculada)}
                                />
                                {' '}{turma.codTurma} - {turma.nome}
                            </label>
                        </li>
                    );
                })}
            </ul>
        </div >

    );


}
export default AlunoTurmasSelector;