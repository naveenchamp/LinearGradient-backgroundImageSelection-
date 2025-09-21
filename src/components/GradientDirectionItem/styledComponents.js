// Style your elements here
import styled from 'styled-components'

export const DirectionButton = styled.button`
  margin: 5px;
  padding: 10px 20px;
  list-style-type: none;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: #ededed;
  color: #1e293b;
  font-weight: bold;
  opacity: ${props => (props.isActive ? 1 : 0.5)};
`
