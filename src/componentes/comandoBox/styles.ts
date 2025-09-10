import styled from 'styled-components'

export const ComandoBoxcontainer = styled.div`
  .git {
    background-color: ${({ theme }) => theme.background_command};
    color: ${({ theme }) => theme.white};
    display: flex;
    flex-direction: column;
    padding: 30px;
    gap: 15px;
    border: 1px solid ${({ theme }) => theme.border};

    .subtitulo {
      display: flex;
      gap: 10px;
      img {
        width: 20px;
        height: 20px;
        align-self: center;
      }
    }
    .titulo {
      display: flex;
      margin: 10px;
      font-size: 20px;
      font-family: Arial, Helvetica, sans-serif;
      img {
        width: 25px;
        height: 25px;
        align-self: center;
      }
    }
    .copiar {
      background-color: ${({ theme }) => theme.gray};
      padding: 20px;
      font-family: Arial, Helvetica, sans-serif;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 20px;
    }
    button {
      background-color: transparent;
      border: none;
      &:hover {
        transform: scale(1.1);
        cursor: pointer;
      }
    }
  }
`
