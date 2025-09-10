import styled from 'styled-components'

export const ToggleContainer = styled.div`
  position: relative;
  width: 80px;
  height: 40px;
  border-radius: 50px;
  padding: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease, border 0.3s ease;
  background-color: ${({ theme }) => theme.button};
`

export const ThumbWrapper = styled.div<{ isDark: boolean }>`
  position: absolute;
  top: 50%;
  left: ${({ isDark }) => (isDark ? '45px' : '5px')};
  transform: translateY(-40%);
  width: 30px;
  height: 30px;
  transition: left 0.5s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    fill: ${({ theme }) => theme.pink} !important;
    color: ${({ theme }) => theme.pink} !important;
  }
`
