import styled from "styled-components";
import { cores } from "../../styles";

export const DestaqueListContainer = styled.section`
    padding: 32px 0;
    color: ${cores.textPrimary}
`;

export const ListDestaque = styled.ul`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    column-gap: 50px;
    margin-top: 40px;
`;

export const TitleDestaque = styled.h2`
    font-size: 36px;
    font-weight: bold;
`;