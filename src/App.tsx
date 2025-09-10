import GlobalStyles from './styles'
import { useSelector } from 'react-redux'
import { RootReducer } from './services/store'
import Page from './page'
import { ThemeProvider } from 'styled-components'
import { darkTheme, lightTheme } from './themes'

function App() {
  const { Isdark } = useSelector((state: RootReducer) => state.theme)
  return (
    <ThemeProvider theme={Isdark ? darkTheme : lightTheme}>
      <GlobalStyles />
      <Page />
    </ThemeProvider>
  )
}

export default App
