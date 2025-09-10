import '@theme-toggles/react/css/Classic.css'
import { Classic } from '@theme-toggles/react'
import { ThumbWrapper, ToggleContainer } from './styles'
import { useTheme } from 'styled-components'
import { RootReducer } from '../../services/store'
import { useDispatch, useSelector } from 'react-redux'
import { Toggle } from '../../services/store/reducers/theme'

const ThemeToggle = () => {
  const theme = useTheme()
  const { Isdark } = useSelector((state: RootReducer) => state.theme)
  const dispatch = useDispatch()

  return (
    <ToggleContainer onClick={() => dispatch(Toggle())}>
      <ThumbWrapper isDark={Isdark}>
        {/* @ts-expect-error: tipos incompletos */}
        <Classic
          toggled={Isdark}
          duration={750}
          className="theme-toggle"
          style={{ fontSize: '30px' }}
          color={theme.pink}
        />
      </ThumbWrapper>
    </ToggleContainer>
  )
}

export default ThemeToggle
