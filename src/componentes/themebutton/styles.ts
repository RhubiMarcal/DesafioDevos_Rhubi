import styled from 'styled-components'

export const ToggleContainer = styled.div`
  position: relative;
  width: 70px;
  height: 35px;
  border-radius: 50px;
  padding: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease, border 0.3s ease;
  background-color: ${({ theme }) => theme.button};
`

export const ThumbWrapper = styled.div<{ isDark: boolean }>`
  position: absolute;
  top: 50%;
  left: ${({ isDark }) => (isDark ? '38px' : '8px')};
  transform: translateY(-40%);
  width: 25px;
  height: 25px;
  transition: left 0.6s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    fill: ${({ theme }) => theme.pink} !important;
    color: ${({ theme }) => theme.pink} !important;
  }
`
