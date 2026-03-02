import styled from "styled-components";
import { cores } from "../../styles";

import fundo from "../../assets/fundo.png"

export const Header = styled.header`
    background-image: url(${fundo});
    background-size: cover;
    background-position: center;
    height: 200px;
    padding: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;

        
        a {
            color: ${cores.textPrimary};
            text-decoration: none;
            font-weight: bold;
    }
    
    div {
        display: flex;
        align-items: center;
    }
            
`

export const Links = styled.ul`
    display: flex;
    margin-left: 40px;
`;

export const LinkItem = styled.li`
    margin-right: 16px;
    
`
export const Cart = styled.a`
    display: flex;

    img {
        margin-left: 4px;
        height: 40px;
    }
`