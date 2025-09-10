import { Asidecontainer } from './styles'
import githubIcon from '../../assets/icon/github.png'
import linuxIcon from '../../assets/icon/linux.png'
import LogoDarkicon from '../../assets/img/logoDark.png'
import { useDispatch, useSelector } from 'react-redux'
import lightLogo from '../../assets/icon/LogoWhite.webp'
import home from '../../assets/icon/homepink.png'
import homewhite from '../../assets/icon/homewhitenew.png'
import githubwhite from '../../assets/icon/whitegithub.png'
import linuxwhite from '../../assets/icon/whitelinux.png'
import { ScreenActive } from '../../services/store/reducers/screen'
import { RootReducer } from '../../services/store'
import ThemeToggle from '../../componentes/themebutton'

const Aside = () => {
  const dispatch = useDispatch()
  const { Isdark } = useSelector((state: RootReducer) => state.theme)
  return (
    <Asidecontainer>
      <div>
        <img
          className="logo"
          src={Isdark ? LogoDarkicon : lightLogo}
          alt="Logo"
        />
        <ul>
          <li
            className="ativado"
            onClick={() => dispatch(ScreenActive('HOME'))}
          >
            <img src={Isdark ? home : homewhite} alt="home" />
            <p>Home</p>
          </li>
          <li
            className="desativado"
            onClick={() => dispatch(ScreenActive('GITHUB'))}
          >
            <img src={Isdark ? githubIcon : githubwhite} alt="githubIcon" />
            <p>GitHub</p>
          </li>
          <li
            className="desativado"
            onClick={() => dispatch(ScreenActive('LINUX'))}
          >
            <img src={Isdark ? linuxIcon : linuxwhite} alt="linuxIcon   " />
            <p>Linux</p>
          </li>
        </ul>
      </div>
      <ThemeToggle />
    </Asidecontainer>
  )
}
export default Aside
