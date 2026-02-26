import {createGlobalStyle} from "styled-components";

export const cores = {
    primary: '#FFEBD9',
    secundary: '#E66767',
    background: '#f9f3ee',
    textSecondary: '#FFEBD9',
    textPrimary: '#E66767',
    tag: '#ee8181'
}

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    text-decoration: none;
    list-style: none;
    font-family: 'Roboto', sans-serif;
}
    body {
        background-color: ${cores.background};
        color: ${cores.textPrimary};
    }

    .container {
        max-width: 1024px;
        width: 100%;
        margin: 0 auto;
    }
`

    