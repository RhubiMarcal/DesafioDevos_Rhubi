import { ComandoBoxcontainer } from './styles'
import dot from '../../assets/icon/dot.png'
import copiar from '../../assets/icon/copiar.png'

type Comando = {
  comando: string
  descricao: string
  exemplo: string
}

const ComandoBox = ({ comando, descricao, exemplo }: Comando) => {
  const copiarTexto = (texto: string) => {
    navigator.clipboard
      .writeText(texto)
      .then(() => {
        alert(`Copiado: ${texto}`)
      })
      .catch(() => {
        alert('Erro ao copiar')
      })
  }

  return (
    <ComandoBoxcontainer>
      <div className="git">
        <div className="titulo">
          <img src={dot} alt="dot" />
          <h3>{descricao}</h3>
        </div>

        <div className="ComandoCopiar">
          <h4>{comando}</h4>
          <button onClick={() => copiarTexto(comando)}>
            <img src={copiar} alt="copiar" />
          </button>
        </div>

        <div className="titulo">
          <img src={dot} alt="dot" />
          <h3>Exemplo</h3>
        </div>

        <div className="ComandoCopiar">
          <h4>{exemplo}</h4>
          <button onClick={() => copiarTexto(exemplo)}>
            <img src={copiar} alt="copiar" />
          </button>
        </div>
      </div>
    </ComandoBoxcontainer>
  )
}

export default ComandoBox
