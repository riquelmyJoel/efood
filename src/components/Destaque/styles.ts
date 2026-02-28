import styled from "styled-components";
import { TagContainer } from "../Tag/styles";
import { cores } from "../../styles";
import { Link } from "react-router-dom";

export const DestaqueContainer = styled(Link)`
    padding: 16px;
    border-radius: 8px;
    position: relative;
    background-color: ${cores.background};
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;

    ${TagContainer}{
        margin-right: 16px;
    }
`

export const TitleCard = styled.h3`
    font-size: 18px;
    font-weight: bold;
    color: ${cores.textPrimary};
    margin-top: 16px;
    display: block;
    margin-bottom: 8px;
`

export const DescriptionCard = styled.p`
    font-size: 14px;
    line-height: 22px;
    color: ${cores.textPrimary};
    display: block;
    margin-top: 16px;
`

export const Infos = styled.div`
    position: absolute;
    top: 16px;
    right: 16px;
    
`

export const Image = styled.img`
    width: 100%;
    height: 280px;
    object-fit: cover;
    border-radius: 8px;
`