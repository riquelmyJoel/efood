import styled from "styled-components";

import { cores } from "../../styles";
import type { TagProps } from ".";

export const TagContainer = styled.div<TagProps>`
    display: inline-block;
    background-color: ${cores.tag};
    color: ${cores.textSecondary};
    font-size: ${(props) => (props.size === 'small' ? '12px' : '16px')};
    font-weight: bold;
    padding: ${(props) => (props.size === 'small' ? '4px 8px' : '8px 16px')};
    border-radius: 4px;
    margin-top: 16px;
`
