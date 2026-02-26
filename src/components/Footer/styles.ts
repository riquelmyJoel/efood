import styled from "styled-components";
import { cores } from "../../styles";

export const Container = styled.footer`
    background-color: ${cores.primary};
    padding: 40px 0;
    font-size: 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;

    a {
        color: ${cores.tag};
        margin-left: 4px;
        text-decoration: none;
    }
` 

export const SectionTitle = styled.h4`
    color: ${cores.textPrimary};
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 16px;
    margin-top:16px;
`

export const Links = styled.ul` 
    display: flex; 
    justify-content: center; 
    align-items: center; 
    padding: 8px; 

    li {
        margin: 0px 8px;
    }
`

export const Link = styled.a`
    text-decoration: none;
    margin-right: 8px;
    display: flex;
    align-items: center;
    text-align: center;
`

export const FooterSection = styled.div`
    margin-bottom: 64px;
`

export const Copyright = styled.p`
    a{
    color: #892507;
    }
`