import { useState } from 'react'
import { especialidadesMock } from '../services/mocks/agendamento'
import './DemonstracaoAgendamentoInicio.css'

const RECOMENDACOES = [
  {
    especialidadeId: 1,
    termos: ['palpitacao', 'coracao acelerado', 'pressao alta'],
  },
  {
    especialidadeId: 2,
    termos: ['tosse', 'coriza', 'febre', 'dor de garganta', 'mal estar'],
  },
  {
    especialidadeId: 3,
    termos: ['diabetes', 'glicose', 'tireoide'],
  },
  {
    especialidadeId: 4,
    termos: ['dor muscular', 'reabilitacao', 'recuperar movimento'],
  },
  {
    especialidadeId: 5,
    termos: ['acompanhamento do idoso', 'saude do idoso'],
  },
  {
    especialidadeId: 6,
    termos: ['enxaqueca', 'dor de cabeca', 'tontura', 'formigamento'],
  },
  {
    especialidadeId: 7,
    termos: ['dor no joelho', 'dor nas costas', 'dor na coluna', 'fratura'],
  },
]

const SINAIS_DE_ALERTA = [
  'dor no peito',
  'dor toracica',
  'falta de ar',
  'me falta o ar',
  'dificuldade para respirar',
  'nao consigo respirar',
  'desmaio',
  'convulsao',
  'sangramento intenso',
  'fraqueza de um lado do corpo',
  'fala enrolada',
]

function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
}

function sinalNaoNegado(texto, sinal) {
  let inicio = texto.indexOf(sinal)
  while (inicio >= 0) {
    const prefixo = texto
      .slice(0, inicio)
      .split(/[,.!?;]/)
      .pop()
      .trim()
      .split(/\s+/)
    if (!prefixo.slice(-4).some((palavra) =>
      ['nao', 'sem', 'nega', 'negou'].includes(palavra)
    )) {
      return true
    }
    inicio = texto.indexOf(sinal, inicio + sinal.length)
  }
  return false
}

function resultadoDemonstrativo(descricao, intensidade) {
  const texto = normalizar(descricao)
  const sinalDeAlerta = SINAIS_DE_ALERTA.some((sinal) =>
    sinalNaoNegado(texto, sinal)
  )

  if (sinalDeAlerta) {
    return {
      prioridade: 'ALTA',
      resumo:
        'Este exemplo contém um sinal de alerta. Em uma situação real, procure atendimento de urgência; não use a demonstração para decidir seus cuidados.',
      especialidade: null,
      urgente: true,
    }
  }

  const recomendacao = RECOMENDACOES.find(({ termos }) =>
    termos.some((termo) => texto.includes(termo))
  )
  const especialidade = especialidadesMock.find(
    (item) => item.id === recomendacao?.especialidadeId && item.ativo
  )

  return {
    prioridade: intensidade >= 4 ? 'MÉDIA' : 'BAIXA',
    resumo: especialidade
      ? `Nesta simulação, os termos informados correspondem a ${especialidade.nome}.`
      : 'A simulação não encontrou uma correspondência no catálogo. Você pode escolher uma especialidade manualmente.',
    especialidade: especialidade || null,
    urgente: false,
  }
}

function PreTriagemDemonstrativa({
  aoVoltar,
  aoAgendar,
  aoVerEspecialidades,
}) {
  const [descricao, setDescricao] = useState('')
  const [duracao, setDuracao] = useState('')
  const [intensidade, setIntensidade] = useState('2')
  const [resultado, setResultado] = useState(null)

  function enviar(event) {
    event.preventDefault()
    setResultado(resultadoDemonstrativo(descricao, Number(intensidade)))
  }

  return (
    <main className="demonstracao-triagem">
      <section>
        <button
          type="button"
          className="demonstracao-consultas-voltar"
          onClick={aoVoltar}
        >
          Voltar à demonstração
        </button>
        <h1>Pré-triagem demonstrativa</h1>
        <p role="note">
          Simulação local por palavras-chave: não usa IA, não envia nem grava
          sintomas e não substitui orientação profissional. Use apenas dados
          fictícios.
        </p>

        {resultado ? (
          <div className="demonstracao-triagem-resultado" aria-live="polite">
            <h2>Resultado simulado</h2>
            <p>
              Prioridade: <strong>{resultado.prioridade}</strong>
            </p>
            <p>{resultado.resumo}</p>
            {resultado.urgente ? (
              <p className="demonstracao-triagem-alerta">
                Não é possível continuar para o agendamento demonstrativo a
                partir deste exemplo.
              </p>
            ) : resultado.especialidade ? (
              <button
                type="button"
                className="demonstracao-agendamento-inicio-botao"
                onClick={() => aoAgendar(resultado.especialidade)}
              >
                Continuar e agendar {resultado.especialidade.nome}
              </button>
            ) : (
              <button
                type="button"
                className="demonstracao-agendamento-inicio-botao"
                onClick={aoVerEspecialidades}
              >
                Escolher especialidade manualmente
              </button>
            )}
            <button
              type="button"
              className="demonstracao-agendamento-inicio-botao-secundario"
              onClick={() => setResultado(null)}
            >
              Fazer outra simulação
            </button>
          </div>
        ) : (
          <form onSubmit={enviar} className="demonstracao-triagem-formulario">
            <label>
              Descreva sintomas fictícios
              <textarea
                required
                maxLength={500}
                value={descricao}
                onChange={(event) => setDescricao(event.target.value)}
                rows={4}
              />
            </label>
            <label>
              Duração (opcional)
              <input
                maxLength={80}
                value={duracao}
                onChange={(event) => setDuracao(event.target.value)}
                placeholder="Ex.: dois dias"
              />
            </label>
            <label>
              Intensidade
              <select
                value={intensidade}
                onChange={(event) => setIntensidade(event.target.value)}
              >
                <option value="1">1 - Muito leve</option>
                <option value="2">2 - Leve</option>
                <option value="3">3 - Moderada</option>
                <option value="4">4 - Forte</option>
                <option value="5">5 - Muito forte</option>
              </select>
            </label>
            <button
              type="submit"
              className="demonstracao-agendamento-inicio-botao"
            >
              Ver resultado simulado
            </button>
          </form>
        )}
      </section>
    </main>
  )
}

export default PreTriagemDemonstrativa
