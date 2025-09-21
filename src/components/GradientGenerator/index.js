import {Component} from 'react'
import GradientDirectionItem from '../GradientDirectionItem'
import {
  StyledContainer,
  ActionButton,
  ColorPickerWrapper,
  InputContainer,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]

class GradientGenerator extends Component {
  state = {
    firstColorInput: '#8ae323',
    secondColorInput: '#014f7b',
    directionInput: 'top',
    firstColor: '#8ae323',
    secondColor: '#014f7b',
    direction: 'top',
  }

  colorfirstChange = event =>
    this.setState({firstColorInput: event.target.value})

  colorsecondChange = event =>
    this.setState({secondColorInput: event.target.value})

  directionChange = value => this.setState({directionInput: value})

  onSubmit = () => {
    const {firstColorInput, secondColorInput, directionInput} = this.state
    this.setState({
      firstColor: firstColorInput,
      secondColor: secondColorInput,
      direction: directionInput,
    })
  }

  render() {
    const {
      firstColorInput,
      secondColorInput,
      directionInput,
      firstColor,
      secondColor,
      direction,
    } = this.state

    return (
      <StyledContainer
        firstColor={firstColor}
        secondColor={secondColor}
        direction={direction}
        data-testid="gradientGenerator"
      >
        <h1>Generate a CSS Color Gradient</h1>

        <p>Choose Direction</p>
        <ul>
          {gradientDirectionsList.map(dir => (
            <li key={dir.directionId}>
              <GradientDirectionItem
                value={dir.value}
                displayText={dir.displayText}
                isActive={directionInput === dir.value}
                onClick={this.directionChange}
              />
            </li>
          ))}
        </ul>

        <p>Pick the Colors</p>
        <ColorPickerWrapper>
          <div>
            <div>
              <p>{firstColorInput}</p>
              <InputContainer
                type="color"
                value={firstColorInput}
                onChange={this.colorfirstChange}
              />
            </div>
          </div>
          <div>
            <div>
              <p>{secondColorInput}</p>
              <InputContainer
                type="color"
                value={secondColorInput}
                onChange={this.colorsecondChange}
              />
            </div>
          </div>
        </ColorPickerWrapper>

        <ActionButton type="button" onClick={this.onSubmit}>
          Generate
        </ActionButton>
      </StyledContainer>
    )
  }
}

export default GradientGenerator
