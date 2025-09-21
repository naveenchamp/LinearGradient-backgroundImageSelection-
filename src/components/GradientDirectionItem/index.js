import {DirectionButton} from './styledComponents'

const GradientDirectionItem = ({displayText, value, isActive, onClick}) => (
  <DirectionButton
    type="button"
    isActive={isActive}
    onClick={() => onClick(value)}
  >
    {displayText}
  </DirectionButton>
)

export default GradientDirectionItem
