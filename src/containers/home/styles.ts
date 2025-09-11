import styled from 'styled-components'

export const HomeContainer = styled.section`
  display: flex;
  margin-top: 60px;
  padding: 40px;
  font-family: 'Montserrat', sans-serif;
  font-weight: bolder;
  flex-direction: column;
  text-align: left;

  img {
    width: 45px;
    height: 45px;
  }
  .title {
    display: flex;
    gap: 10px;
  }
  h1 {
    font-size: 40px;
    color: ${({ theme }) => theme.title};
  }

  p {
    margin-top: 40px;
    max-width: 650px;
    font-size: 16px;
    font-weight: bold;
    line-height: 1.6;
    color: ${({ theme }) => theme.title};
    font-family: Arial, Helvetica, sans-serif;
  }
`
