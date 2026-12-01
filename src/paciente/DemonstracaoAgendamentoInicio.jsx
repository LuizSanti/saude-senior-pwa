import { Link } from 'react-router-dom'
import './DemonstracaoAgendamentoInicio.css'

function DemonstracaoAgendamentoInicio() {
  return (
    <main className="demonstracao-agendamento-inicio">
      <section>
        <h1>Agendamento demonstrativo</h1>
        <p>
          Este fluxo usa profissionais e horários sintéticos identificados no
          sistema. As reservas são marcadas como demonstrativas e não aparecem
          nas agendas reais.
        </p>
        <Link
          className="demonstracao-agendamento-inicio-botao"
          to="/especialidade"
          state={{ demonstrativo: true }}
        >
          Iniciar demonstração
        </Link>
      </section>
    </main>
  )
}

export default DemonstracaoAgendamentoInicio
