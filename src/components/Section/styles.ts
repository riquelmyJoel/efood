import styled from "styled-components";
import type { Props } from ".";
import { DestaqueContainer } from "../Destaque/styles";
import { cores } from "../../styles";


export const Container = styled.section<Omit<Props, 'title' >>`
    padding: 32px 0;
    background-color: ${props => props.background === 'primary' ? cores.background : cores.secundary};
    color: ${cores.textSecondary};

    ${DestaqueContainer} {
        background-color: ${props => props.background === 'primary' ? cores.textPrimary : cores.textSecondary};
    }

    p {
        font-size: 14px;
        line-height: 22px;
        max-width: 640px
    }
`;


export const Title = styled.h2`
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 40px;
`
