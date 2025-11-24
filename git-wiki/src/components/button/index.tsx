import {ButtonContainer} from './styles'


type ButtonProps = {
    onClick: () => void | Promise<void>;
}

export const Button = ({onClick}:ButtonProps) =>{

    return (
        <ButtonContainer onClick={onClick}>
            Buscar
        </ButtonContainer>
        
    )
}