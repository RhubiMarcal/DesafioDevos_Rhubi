import styled from 'styled-components'

export const Asidecontainer = styled.aside`
  position: sticky;
  z-index: 1;
  top: 0;
  min-width: 23%;
  height: 100vh;
  background-color: ${({ theme }) => theme.black};
  padding: 20px 30px 20px 20px;
  color: ${({ theme }) => theme.white};
  justify-content: space-between;
  max-width: 23%;

  font-family: 'Montserrat', sans-serif;
  font-weight: bolder;
  display: flex;
  flex-direction: column;
  gap: 30px;

  .logo {
    width: 200px;
    height: 68px;
    margin: 30px 0 30px 0;
  }

  .Titulo {
    font-size: 32px;
    font-style: italic;
    font-weight: lighter;
  }
  ul {
    font-size: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;

    li {
      padding: 20px 140px 20px 20px;
      max-height: max-content;
      display: flex;
      gap: 20px;

      &:hover {
        background-color: ${({ theme }) => theme.hover};
        border-radius: 10px;
        cursor: pointer;
      }

      img {
        width: 30xp;
        height: 30px;
      }
    }
  }
`
