// styledComponents.js
import styled from 'styled-components'

export const StyledContainer = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-image: ${props =>
    `linear-gradient(to ${props.direction}, ${props.firstColor}, ${props.secondColor})`};
  color: #ffffff;
  font-family: 'Roboto';

  ul {
    display: flex;
    list-style: none;
    padding: 0;
    margin: 0;
    gap: 10px;
  }
`

export const DirectionButton = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: #ededed;
  color: #1e293b;
  font-weight: bold;
  opacity: ${props => (props.isActive ? 1 : 0.5)};
  transition: all 0.3s;
`

export const ActionButton = styled.button`
  margin: 15px 0;
  padding: 12px 30px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: #014f7b;
  color: #fff;
  font-weight: bold;
  transition: all 0.3s;
  &:hover {
    opacity: 0.9;
  }
`

export const ColorPickerWrapper = styled.div`
  display: flex;
  gap: 20px;
`
export const InputContainer = styled.input`
  border: none;
  width: 80px;
  height: 40px;
  cursor: pointer;
  border-radius: 8px;
  padding: 0;
  background: transparent;
`
