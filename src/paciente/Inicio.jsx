import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BarraNavegacao from '../components/BarraNavegacao'
import {
  IconeHospital,
  IconeMicrofone,
  IconePrancheta,
  IconeRelogio,
  IconeSino,
} from '../components/icones'
import { useAuth } from '../hooks/useAuth'
import lupaIcone from '../assets/lupaIcone.svg'
import { listarConsultasComDetalhes } from '../services/agendamentoService'
import { buscarPerfilPaciente } from '../services/gestaoService'
import './Inicio.css'

const USAR_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const CONSULTAS_DEMONSTRATIVAS_VAZIAS = []

function doisPrimeirosNomes(nome = '') {
  return nome.trim().split(/\s+/).slice(0, 2).join(' ')
}

function iniciais(nome = '') {
  const partes = nome.trim().split(/\s+/)
  return ((partes[0]?.[0] ?? '') + (partes[1]?.[0] ?? '')).toUpperCase()
}

function partesDataConsulta(inicio) {
  const partes = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    timeZone: 'America/Recife',
  }).formatToParts(new Date(inicio))

  return {
    dia: partes.find((parte) => parte.type === 'day')?.value || '',
    mes: (partes.find((parte) => parte.type === 'month')?.value || '')
      .replace('.', '')
      .toUpperCase(),
  }
}

function enderecoClinica(clinica) {
  return [
    clinica?.logradouro,
    clinica?.numero,
    clinica?.bairro,
    clinica?.cidade,
    clinica?.uf,
  ]
    .filter(Boolean)
    .join(', ')
}

function Inicio({
  aoNavegar,
  demonstracao = false,
  consultasDemonstrativas = CONSULTAS_DEMONSTRATIVAS_VAZIAS,
  mensagemDemonstracao = '',
  aoBuscar,
  aoMarcarConsulta,
  aoMarcarExame,
  aoAbrirPreTriagem,
}) {
  const { usuario } = useAuth()
  const navigate = useNavigate()
  const [nomePerfil, setNomePerfil] = useState('')
  const [erroPerfil, setErroPerfil] = useState('')
  const [consulta, setConsulta] = useState(null)
  const [carregandoConsulta, setCarregandoConsulta] = useState(true)
  const [erroConsulta, setErroConsulta] = useState('')

  useEffect(() => {
    let ativa = true

    if (demonstracao) {
      return () => {
        ativa = false
      }
    }

    if (!USAR_MOCK) {
      buscarPerfilPaciente()
        .then((perfil) => {
          if (typeof perfil?.nome !== 'string' || !perfil.nome.trim()) {
            throw new Error('O perfil não retornou o nome completo.')
          }
          if (ativa) setNomePerfil(perfil.nome.trim())
        })
        .catch(() => {
          if (ativa) {
            setErroPerfil(
              'Não foi possível carregar seu nome completo. Confira seus dados no perfil.'
            )
          }
        })
    }

    listarConsultasComDetalhes()
      .then((consultas) => {
        const agora = Date.now()
        const proxima = consultas
          .filter(
            (item) =>
              item.status === 'CONFIRMADO' &&
              new Date(item.inicio).getTime() > agora
          )
          .sort((a, b) => new Date(a.inicio) - new Date(b.inicio))[0]

        if (ativa) setConsulta(proxima || null)
      })
      .catch((error) => {
        if (ativa) setErroConsulta(error.message)
      })
      .finally(() => {
        if (ativa) setCarregandoConsulta(false)
      })

    return () => {
      ativa = false
    }
  }, [demonstracao, consultasDemonstrativas])

  const consultaExibida = demonstracao
    ? consultasDemonstrativas
        .filter((item) => item.status === 'CONFIRMADO')
        .sort((a, b) => new Date(a.inicio) - new Date(b.inicio))[0] || null
    : consulta
  const consultaCarregando = demonstracao ? false : carregandoConsulta
  const nomeUsuario = usuario?.nome?.trim()
  const nomeEmail = usuario?.email?.split('@')[0]
  const nomeExibicao = demonstracao
    ? 'Ana Costa'
    : nomePerfil ||
      (USAR_MOCK || nomeUsuario !== nomeEmail ? nomeUsuario : '') ||
      'Paciente'

  return (
    <main className="inicio">
      <header className="inicio-topo">
        <div className="inicio-avatar" aria-hidden="true">
          {iniciais(nomeExibicao)}
        </div>
        <div className="inicio-saudacao">
          <p className="inicio-bemvindo">Bem vindo</p>
          <h1 className="inicio-nome">
            {doisPrimeirosNomes(nomeExibicao)}
          </h1>
        </div>
        <button type="button" className="inicio-sino" aria-label="Notificações">
          <IconeSino />
          <span className="inicio-sino-ponto" aria-hidden="true" />
        </button>
      </header>

      {erroPerfil && (
        <p className="inicio-perfil-aviso" role="status">
          {erroPerfil}
        </p>
      )}
      {demonstracao && (
        <p className="inicio-perfil-aviso" role="note">
          Modo demonstração: use dados fictícios; agendamentos não são gravados.
        </p>
      )}
      {mensagemDemonstracao && (
        <p className="inicio-perfil-aviso" role="status">
          {mensagemDemonstracao}
        </p>
      )}

      <button
        type="button"
        className="inicio-busca"
        onClick={() =>
          demonstracao ? aoBuscar?.() : navigate('/buscar')
        }
      >
        <img src={lupaIcone} alt="" className="inicio-busca-lupa" />
        <span className="inicio-busca-texto">Procurar clínica ou especialidade</span>
        <IconeMicrofone />
      </button>

      <section className="inicio-atalhos" aria-label="Atalhos">
        <button
          type="button"
          className="inicio-atalho"
          onClick={() =>
            demonstracao
              ? aoMarcarConsulta?.()
              : navigate('/especialidade')
          }
        >
          <IconePrancheta />
          <span>
            Marcar
            <br />
            Consulta
          </span>
        </button>
        <button
          type="button"
          className="inicio-atalho"
          onClick={() =>
            demonstracao ? aoMarcarExame?.() : navigate('/exames')
          }
        >
          <IconeHospital />
          <span>
            Marcar
            <br />
            Exame
          </span>
        </button>
      </section>

      <button
        type="button"
        className="inicio-triagem"
        onClick={() =>
          demonstracao
            ? aoAbrirPreTriagem?.()
            : navigate('/pre-triagem')
        }
      >
        <h2>Pré-triagem</h2>
        <p>Descreva seus sintomas para receber orientação inicial</p>
      </button>

      <section className="inicio-proxima" aria-labelledby="titulo-proxima">
        <h2 id="titulo-proxima" className="inicio-proxima-titulo">
          Sua Próxima consulta
        </h2>

        {consultaCarregando ? (
          <p className="inicio-vazio" role="status">
            Carregando sua próxima consulta...
          </p>
        ) : erroConsulta ? (
          <div className="inicio-vazio inicio-consulta-erro" role="alert">
            <p>{erroConsulta}</p>
            <button type="button" onClick={() => navigate('/consultas')}>
              Ver consultas
            </button>
          </div>
        ) : consultaExibida ? (
          <article className="inicio-consulta">
            <span className="inicio-consulta-status">CONFIRMADA</span>
            <div className="inicio-consulta-data">
              <span className="inicio-consulta-mes">
                {partesDataConsulta(consultaExibida.inicio).mes}
              </span>
              <span className="inicio-consulta-dia">
                {partesDataConsulta(consultaExibida.inicio).dia}
              </span>
            </div>
            <div className="inicio-consulta-info">
              <h3 className="inicio-consulta-medico">
                {consultaExibida.profissional?.nome ||
                  consultaExibida.profissionalNome ||
                  'Profissional não informado'}
              </h3>
              <p className="inicio-consulta-especialidade">
                {consultaExibida.especialidade?.nome ||
                  consultaExibida.especialidadeNome ||
                  'Especialidade não informada'}
              </p>
              <p className="inicio-consulta-hora">
                <IconeRelogio />
                {new Intl.DateTimeFormat('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                  timeZone: 'America/Recife',
                }).format(new Date(consultaExibida.inicio))}
              </p>
              <p className="inicio-consulta-local">
                {consultaExibida.clinica?.nome ||
                  consultaExibida.clinicaNome ||
                  'Unidade não informada'}
                <br />
                {enderecoClinica(consultaExibida.clinica) ||
                  (demonstracao
                    ? 'Reserva simulada neste navegador'
                    : 'Endereço não informado')}
              </p>
            </div>
          </article>
        ) : (
          <p className="inicio-vazio">Você ainda não tem consultas marcadas.</p>
        )}
      </section>

      <BarraNavegacao itemAtivo="inicio" aoNavegar={aoNavegar} />
    </main>
  )
}

export default Inicio