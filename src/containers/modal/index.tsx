import ComandoBox from '../../componentes/comandoBox'
import { useGetQuery } from '../../services/api'
import linuxicon from '../../assets/icon/whitelinux.png'
import githubicon from '../../assets/icon/whitegithub.png'
import githublack from '../../assets/icon/githubBlack.png'
import linuxblack from '../../assets/icon/linuxblack.png'
import { RootReducer } from '../../services/store'
import { useSelector } from 'react-redux'
import { Modalcontainer } from './styles'
import Home from '../home'
import { useState } from 'react'

type ModalProps = {
  screenActive: 'LINUX' | 'GITHUB' | 'HOME'
}

const Modal = ({ screenActive }: ModalProps) => {
  const [filter, setFilter] = useState('')
  const { data } = useGetQuery()
  const { Isdark } = useSelector((state: RootReducer) => state.theme)

  const comandos =
    screenActive === 'LINUX' ? data?.linux.comandos : data?.github.comandos

  const normalize = (str: string) => str.toLowerCase().trim()

  const comandosSeguros = comandos || []

  const comandosFiltrados =
    filter.length >= 3
      ? comandosSeguros.filter((c) =>
          [c.comando, c.descricao, c.exemplo].some((campo) =>
            normalize(campo).includes(normalize(filter))
          )
        )
      : comandosSeguros

  const icons = {
    dark: screenActive === 'LINUX' ? linuxicon : githubicon,
    light: screenActive === 'LINUX' ? linuxblack : githublack
  }

  if (screenActive === 'HOME') {
    return <Home />
  } else {
    return (
      <Modalcontainer>
        <div className="Name">
          <img src={Isdark ? icons.dark : icons.light} alt="githubicon" />
          <h1>{screenActive}</h1>
        </div>
        <input
          placeholder="Filtre o comando aqui..."
          type="Filtro"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        {comandosFiltrados.map((c, i) => (
          <ComandoBox
            comando={c.comando}
            descricao={c.descricao}
            exemplo={c.exemplo}
            key={i}
          />
        ))}
      </Modalcontainer>
    )
  }
}

export default Modal
