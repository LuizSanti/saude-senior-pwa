import { requisitarApi } from './apiService'

export function enviarPreTriagem(dados) {
  return requisitarApi('/pre-triagens', {
    metodo: 'POST',
    dados,
  })
}
