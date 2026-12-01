import { useState } from 'react'
import EscolherEspecialidade from './EscolherEspecialidade'
import EscolherUnidade from './EscolherUnidade'
import EscolherProfissional from './EscolherProfissional'
import './DemonstracaoAgendamentoInicio.css'

function DemonstracaoAgendamentoInicio() {
  const [etapa, setEtapa] = useState('inicio')
  const [especialidade, setEspecialidade] = useState(null)
  const [unidade, setUnidade] = useState(null)
  const [consultas, setConsultas] = useState([])

  if (etapa === 'especialidade') {
    return (
      <EscolherEspecialidade
        sandbox
        aoVoltar={() => setEtapa('inicio')}
        aoSelecionar={(opcao) => {
          setEspecialidade(opcao)
          setEtapa('unidade')
        }}
      />
    )
  }

  if (etapa === 'unidade') {
    return (
      <EscolherUnidade
        especialidade={especialidade}
        sandbox
        aoVoltar={() => setEtapa('especialidade')}
        aoSelecionar={(opcao) => {
          setUnidade(opcao)
          setEtapa('horario')
        }}
      />
    )
  }

  if (etapa === 'horario') {
    return (
      <EscolherProfissional
        especialidade={especialidade}
        unidade={unidade}
        demonstrativo
        sandbox
        aoVoltar={() => setEtapa('unidade')}
        aoIrInicio={() => setEtapa('inicio')}
        aoVerConsultas={() => setEtapa('consultas')}
        aoAgendamentoConfirmado={(consulta) =>
          setConsultas((atuais) => [consulta, ...atuais])
        }
      />
    )
  }

  if (etapa === 'consultas') {
    return (
      <main className="demonstracao-consultas">
        <section>
          <button
            type="button"
            className="demonstracao-consultas-voltar"
            onClick={() => setEtapa('inicio')}
          >
            Voltar à demonstração
          </button>
          <h1>Consultas agendadas</h1>
          <p>
            Estas reservas simuladas ficam disponíveis enquanto esta
            demonstração estiver aberta. Ao recarregar a página, elas serão
            apagadas.
          </p>
          {consultas.length ? (
            <ul className="demonstracao-consultas-lista">
              {consultas.map((consulta) => (
                <li key={consulta.id}>
                  <article>
                    <h2>{consulta.especialidadeNome}</h2>
                    <p>
                      {new Intl.DateTimeFormat('pt-BR', {
                        dateStyle: 'long',
                        timeStyle: 'short',
                        timeZone: 'America/Recife',
                      }).format(new Date(consulta.inicio))}
                    </p>
                    <p>{consulta.profissionalNome}</p>
                    <p>{consulta.clinicaNome}</p>
                    <p>
                      Status: <strong>Confirmada (simulação)</strong>
                    </p>
                    <p>
                      Código: <strong>{consulta.codigoConfirmacao}</strong>
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status">Você ainda não agendou consultas nesta demonstração.</p>
          )}
          <button
            type="button"
            className="demonstracao-agendamento-inicio-botao"
            onClick={() => setEtapa('especialidade')}
          >
            Agendar outra consulta
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="demonstracao-agendamento-inicio">
      <section>
        <h1>Agendamento demonstrativo</h1>
        <p>
          Experimente o fluxo sem fazer login. Profissionais, horários e
          confirmações são simulados neste navegador; nada será gravado no
          sistema.
        </p>
        <button
          type="button"
          className="demonstracao-agendamento-inicio-botao"
          onClick={() => setEtapa('especialidade')}
        >
          Iniciar demonstração
        </button>
        <button
          type="button"
          className="demonstracao-agendamento-inicio-botao-secundario"
          onClick={() => setEtapa('consultas')}
        >
          Ver consultas agendadas ({consultas.length})
        </button>
      </section>
    </main>
  )
}

export default DemonstracaoAgendamentoInicio
