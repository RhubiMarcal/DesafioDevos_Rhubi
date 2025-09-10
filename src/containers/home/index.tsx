import { useSelector } from 'react-redux'
import { HomeContainer } from './styles'
import home from '../../assets/icon/homeblacknew.png'
import homewhite from '../../assets/icon/homewhitenew.png'
import { RootReducer } from '../../services/store'

const Home = () => {
  const { Isdark } = useSelector((state: RootReducer) => state.theme)
  return (
    <HomeContainer>
      <div>
        <div className="title">
          <img src={Isdark ? homewhite : home} alt="home" />
          <h1>Bem-vindo à Comandoteca</h1>
        </div>
        <p>
          Aqui você encontra, de forma organizada e prática, os principais
          comandos de GitHub e Linux. A ideia é ter um lugar simples para
          consultar quando precisar, sem perder tempo procurando em vários sites
          ou manuais. Explore, copie e aprenda — sua memória de comandos sempre
          à mão.
        </p>
      </div>
    </HomeContainer>
  )
}

export default Home
