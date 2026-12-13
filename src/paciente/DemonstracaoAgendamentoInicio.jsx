import { useState } from 'react'
import EscolherEspecialidade from './EscolherEspecialidade'
import EscolherUnidade from './EscolherUnidade'
import EscolherProfissional from './EscolherProfissional'
import Inicio from './Inicio'
import PreTriagemDemonstrativa from './PreTriagemDemonstrativa'
import './DemonstracaoAgendamentoInicio.css'

function DemonstracaoAgendamentoInicio() {
  const [etapa, setEtapa] = useState('inicio')
  const [especialidade, setEspecialidade] = useState(null)
  const [retornoEspecialidade, setRetornoEspecialidade] = useState('inicio')
  const [unidade, setUnidade] = useState(null)
  const [consultas, setConsultas] = useState([])
  const [mensagemInicio, setMensagemInicio] = useState('')

  if (etapa === 'triagem') {
    return (
      <PreTriagemDemonstrativa
        aoVoltar={() => setEtapa('inicio')}
        aoAgendar={(opcao) => {
          setEspecialidade(opcao)
          setEtapa('unidade')
        }}
        aoVerEspecialidades={() => {
          setRetornoEspecialidade('triagem')
          setEtapa('especialidade')
        }}
      />
    )
  }

  if (etapa === 'especialidade') {
    return (
      <EscolherEspecialidade
        sandbox
        aoVoltar={() => setEtapa(retornoEspecialidade)}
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
        agendaDemonstrativaApi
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
    <Inicio
      demonstracao
      consultasDemonstrativas={consultas}
      mensagemDemonstracao={mensagemInicio}
      aoNavegar={(item) => {
        if (item === 'inicio') {
          setMensagemInicio('')
          setEtapa('inicio')
        }
        if (item === 'consultas') {
          setMensagemInicio('')
          setEtapa('consultas')
        }
        if (item === 'perfil') {
          setMensagemInicio(
            'O perfil não faz parte desta demonstração pública.'
          )
        }
      }}
      aoBuscar={() => {
        setMensagemInicio('')
        setRetornoEspecialidade('inicio')
        setEtapa('especialidade')
      }}
      aoMarcarConsulta={() => {
        setMensagemInicio('')
        setRetornoEspecialidade('inicio')
        setEtapa('especialidade')
      }}
      aoMarcarExame={() =>
        setMensagemInicio(
          'O agendamento de exames não está incluído nesta demonstração.'
        )
      }
      aoAbrirPreTriagem={() => {
        setMensagemInicio('')
        setEtapa('triagem')
      }}
    />
  )
}

export default DemonstracaoAgendamentoInicio
