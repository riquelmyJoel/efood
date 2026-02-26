import { Link } from 'react-router-dom'
import Styled from 'styled-components'

import { cores } from '../../styles'



export const ButtonContainer = Styled.button`   
    margin-top: 16px;
    background: ${cores.primary};
    color: ${cores.textSecondary};
    font-size: 16px;
    font-weight: bold;
    padding: 8px 16px;
    cursor: pointer;
    border-radius: 8px;
`

export const ButtonLink = Styled(Link)`
    margin-top: 16px;
    background: ${cores.secundary};
    color: ${cores.textSecondary};
    font-size: 16px;
    font-weight: bold;
    padding: 8px 16px;
    cursor: pointer;
    text-decoration: none;
    border-radius: 8px;
`