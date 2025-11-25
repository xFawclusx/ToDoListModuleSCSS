import React from 'react'
import '../estilos/InputAgregar.scss'

const InputAgregar = ({valorInput, setValorInput}) => {
  const handleInputChange = (event) => {
    setValorInput(event.target.value);
  }
  return (
    <div>
      <input type="text" placeholder="Escribe una nueva tarea..." className='inputAgregar' onChange={handleInputChange} value={valorInput}/>
    </div>
  )
}

export default InputAgregar
