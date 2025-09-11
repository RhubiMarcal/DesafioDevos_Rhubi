import styled from 'styled-components'

export const ComandoBoxcontainer = styled.div`
  .git {
    background-color: ${({ theme }) => theme.background_command};
    color: ${({ theme }) => theme.white};
    display: flex;
    flex-direction: column;
    padding: 20px;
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
      font-size: 16px;
      font-family: Arial, Helvetica, sans-serif;
      img {
        width: 15px;
        height: 15px;
        align-self: center;
      }
    }
    .ComandoCopiar {
      background-color: ${({ theme }) => theme.gray};
      padding: 15px;
      font-family: Arial, Helvetica, sans-serif;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 16px;
      img {
        width: 25px;
      }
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
