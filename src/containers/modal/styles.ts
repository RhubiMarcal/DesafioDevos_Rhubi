import styled from 'styled-components'

export const Modalcontainer = styled.div`
  display: flex;
  min-width: 50%;
  gap: 30px;
  flex-direction: column;
  margin: 50px 100px 0 80px;
  .Name {
    display: flex;
    align-items: center;
    color: ${({ theme }) => theme.title};
    font-family: 'Montserrat', sans-serif;
    gap: 20px;
    margin-bottom: 20px;
    h1 {
      font-size: 48px;
    }
    img {
      width: 70px;
    }
  }
  input {
    padding: 15px;
    border: 1px solid ${({ theme }) => theme.input};
    font-size: 16afpx;
  }
`
