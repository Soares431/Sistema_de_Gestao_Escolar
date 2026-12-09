package br.com.mildevs.sistema_escolar_api.DTO.AlunoDTO;

import br.com.mildevs.sistema_escolar_api.DTO.Turma.TurmaResponseDTO;
import br.com.mildevs.sistema_escolar_api.DTO.Turma.TurmaResumoDTO;

import java.util.List;

import java.time.LocalDate;

public class AlunoResponseDTO {

    private Integer matricula;
    private String nome;
    private String serie;
    private LocalDate dataNascimento;

    private List<TurmaResumoDTO> turmas;

    public AlunoResponseDTO(Integer matricula, String nome, String serie, LocalDate dataNascimento, List<TurmaResumoDTO> turmas) {
        this.matricula = matricula;
        this.nome = nome;
        this.serie = serie;
        this.dataNascimento = dataNascimento;
        this.turmas = turmas;
    }

    public Integer getMatricula() {
        return matricula;
    }

    public String getNome() {
        return nome;
    }

    public String getSerie() {
        return serie;
    }

    public LocalDate getDataNascimento() {
        return dataNascimento;
    }

    public List<TurmaResumoDTO> getTurmas() {
        return turmas;
    }

    public void setTurmas(List<TurmaResumoDTO> turmas) {
        this.turmas = turmas;
    }
}
