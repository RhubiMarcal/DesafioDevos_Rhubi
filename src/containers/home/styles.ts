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
    width: 60px;
    height: 60px;
  }
  .title {
    display: flex;
    gap: 20px;
  }
  h1 {
    font-size: 48px;
    color: ${({ theme }) => theme.title};
  }

  p {
    margin-top: 50px;
    max-width: 800px;
    font-size: 20px;
    font-weight: bold;
    line-height: 1.6;
    color: ${({ theme }) => theme.title};
    font-family: Arial, Helvetica, sans-serif;
  }
`
