import PainelIndicadores from './PainelIndicadores'
import { Link } from 'react-router-dom'
import './DemonstracaoIndicadores.css'

function DemonstracaoIndicadores() {
  return (
    <main className="demonstracao-indicadores">
      <header className="demonstracao-indicadores-topo">
        <p>Saúde Sênior</p>
        <h1>Dashboard demonstrativo</h1>
        <span>
          Acesso público para avaliação acadêmica. Os dados são sintéticos e
          não representam pacientes nem a operação real.
        </span>
      </header>
      <section className="demonstracao-indicadores-conteudo">
        <PainelIndicadores somenteDemonstracao />
        <Link
          className="demonstracao-indicadores-agendamento"
          to="/demonstracao/agendamento"
        >
          Experimentar agendamento demonstrativo
        </Link>
      </section>
    </main>
  )
}

export default DemonstracaoIndicadores
