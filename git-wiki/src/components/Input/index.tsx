import {InputContainer} from './styles'

type InputProps = {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}


export const Input = ({value, onChange}:InputProps) =>{

    return (
    
        <InputContainer
            value ={value}
            onChange={onChange}>
            <input/>
        </InputContainer>
        
    )
}