export const especialidadesMock = [
  { id: 1, nome: 'Cardiologia', ativo: true },
  { id: 2, nome: 'Clínica Geral', ativo: true },
  { id: 3, nome: 'Endocrinologia', ativo: true },
  { id: 4, nome: 'Fisioterapia', ativo: true },
  { id: 5, nome: 'Geriatria', ativo: true },
  { id: 6, nome: 'Neurologia', ativo: true },
  { id: 7, nome: 'Ortopedia e Traumatologia', ativo: true },
]

export const especialidadesDemonstrativasMock = [
  { id: 2, nome: 'Alergia respiratória', ativo: true },
  { id: 4, nome: 'Cardiologia', ativo: true },
  { id: 11, nome: 'Fisioterapia', ativo: true },
]

export const clinicasMock = [
  { id: 1, nome: 'Hospital Esperança', ativo: true },
  { id: 2, nome: 'Hospital da Restauração', ativo: true },
  { id: 3, nome: 'UPA Nossa Senhora Terezinha', ativo: true },
  { id: 4, nome: 'Clínica Joana Bezerra', ativo: true },
]

export const clinicasDemonstrativasMock = [
  {
    id: 1,
    nome: 'US 223 Centro de Reabilitação',
    ativo: true,
    especialidadesIds: [11],
  },
  {
    id: 2,
    nome: 'US 321 Central de Alergologia',
    ativo: true,
    especialidadesIds: [2],
  },
  {
    id: 3,
    nome: 'US 443 UPAE Arruda',
    ativo: true,
    especialidadesIds: [4],
  },
]

export const profissionaisMock = [
  {
    id: 1,
    nome: 'Dra. Manuela Padrão',
    conselho: 'CRM',
    registroProfissional: '9909',
    ufRegistro: 'PE',
    ativo: true,
  },
  {
    id: 2,
    nome: 'Dra. Carla Minoria',
    conselho: 'CRM',
    registroProfissional: '9910',
    ufRegistro: 'PE',
    ativo: true,
  },
]

export const examesMock = [
  { id: 1, nome: 'Antígeno Prostático Específico', ativo: true },
  { id: 2, nome: 'Avaliação Cardiológica', ativo: true },
  { id: 3, nome: 'Avaliação Oftalmológica', ativo: true },
  { id: 4, nome: 'Colonoscopia', ativo: true },
  { id: 5, nome: 'Glicemia de Jejum/Hemoglobina', ativo: true },
  { id: 6, nome: 'Hemograma Completo', ativo: true },
  { id: 7, nome: 'Mamografia', ativo: true },
]
