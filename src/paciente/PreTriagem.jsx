import { useState } from 'react'
import BarraNavegacao from '../components/BarraNavegacao'
import { enviarPreTriagem } from '../services/preTriagemService'
import './PreTriagem.css'

const FAIXAS_ETARIAS = [
  'Menos de 18 anos',
  '18 a 29 anos',
  '30 a 44 anos',
  '45 a 59 anos',
  '60 a 74 anos',
  '75 anos ou mais',
]

function PreTriagem({
  aoVoltar,
  aoNavegar,
  aoSelecionarEspecialidade,
  aoVerEspecialidades,
}) {
  const [descricao, setDescricao] = useState('')
  const [duracao, setDuracao] = useState('')
  const [intensidade, setIntensidade] = useState('')
  const [faixaEtaria, setFaixaEtaria] = useState('')
  const [informacoesExtras, setInformacoesExtras] = useState('')
  const [resultado, setResultado] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  async function enviar(event) {
    event.preventDefault()
    setCarregando(true)
    setErro('')
    setResultado(null)

    try {
      const resposta = await enviarPreTriagem({
        descricao,
        duracao,
        intensidade: Number(intensidade),
        faixaEtaria,
        ...(informacoesExtras.trim() && {
          informacoesExtras: informacoesExtras.trim(),
        }),
      })
      setResultado(resposta)
    } catch (error) {
      setErro(error.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="pre-triagem">
      <header className="pre-triagem-topo">
        <button type="button" onClick={aoVoltar} aria-label="Voltar ao início">
          Voltar
        </button>
        <h1>Pré-triagem</h1>
      </header>

      <section className="pre-triagem-conteudo">
        <p className="pre-triagem-introducao">
          Conte como está se sentindo para receber uma orientação inicial.
          Isso não substitui avaliação de um profissional de saúde. Se a IA
          externa estiver habilitada no servidor, os dados serão processados
          pelo provedor configurado; evite informar dados que identifiquem você.
        </p>

        {resultado ? (
          <section className="pre-triagem-resultado" aria-live="polite">
            <h2>Orientação inicial</h2>
            <p className="pre-triagem-prioridade">
              Prioridade: <strong>{resultado.nivelPrioridade}</strong>
            </p>
            <p>{resultado.resumo}</p>
            <p className="pre-triagem-aviso">{resultado.aviso}</p>
            <p className="pre-triagem-origem">
              Resultado gerado por {resultado.origem === 'IA' ? 'IA' : 'fallback'}.
            </p>
            {resultado.especialidades.length ? (
              <>
                <h3>Especialidades sugeridas</h3>
                <ul>
                  {resultado.especialidades.map((especialidade) => (
                    <li key={especialidade.id}>
                      <button
                        type="button"
                        onClick={() =>
                          aoSelecionarEspecialidade(especialidade)
                        }
                      >
                        Buscar {especialidade.nome}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="pre-triagem-sem-especialidade">
                <p>Consulte também o catálogo completo de especialidades:</p>
                <button
                  type="button"
                  className="pre-triagem-nova"
                  onClick={aoVerEspecialidades}
                >
                  Consultar especialidades disponíveis
                </button>
              </div>
            )}
            <button
              type="button"
              className="pre-triagem-nova"
              onClick={() => setResultado(null)}
            >
              Fazer outra pré-triagem
            </button>
          </section>
        ) : (
          <form onSubmit={enviar}>
            <label>
              Descreva seus sintomas
              <textarea
                required
                maxLength={3000}
                value={descricao}
                onChange={(event) => setDescricao(event.target.value)}
                rows={5}
              />
            </label>

            <label>
              Há quanto tempo você sente isso?
              <input
                required
                maxLength={120}
                value={duracao}
                onChange={(event) => setDuracao(event.target.value)}
                placeholder="Ex.: há dois dias"
              />
            </label>

            <label>
              Qual é a intensidade dos sintomas?
              <select
                required
                value={intensidade}
                onChange={(event) => setIntensidade(event.target.value)}
              >
                <option value="">Selecione de 1 a 5</option>
                <option value="1">1 - Muito leve</option>
                <option value="2">2 - Leve</option>
                <option value="3">3 - Moderada</option>
                <option value="4">4 - Forte</option>
                <option value="5">5 - Muito forte</option>
              </select>
            </label>

            <label>
              Faixa etária
              <select
                required
                value={faixaEtaria}
                onChange={(event) => setFaixaEtaria(event.target.value)}
              >
                <option value="">Selecione sua faixa etária</option>
                {FAIXAS_ETARIAS.map((faixa) => (
                  <option key={faixa} value={faixa}>
                    {faixa}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Informações extras (opcional)
              <textarea
                maxLength={1500}
                value={informacoesExtras}
                onChange={(event) => setInformacoesExtras(event.target.value)}
                rows={3}
              />
            </label>

            {erro && (
              <p className="pre-triagem-erro" role="alert">
                {erro}
              </p>
            )}

            <button type="submit" disabled={carregando}>
              {carregando ? 'Analisando...' : 'Receber orientação'}
            </button>
          </form>
        )}
      </section>

      <BarraNavegacao aoNavegar={aoNavegar} itemAtivo="inicio" />
    </main>
  )
}

export default PreTriagem
