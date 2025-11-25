import React, {useState} from 'react'
import InputAgregar from './InputAgregar'
import BotonAgregar from './BotonAgregar'
import '../estilos/Formulario.scss'

const Formulario = ({agregarTarea}) => {
  const [valorInput, setValorInput] = useState('');
  const handleAgregarClick = () => {
    if (valorInput.trim() !== '') {
      agregarTarea(valorInput);
      setValorInput(''); // Limpiar el input después de agregar
    }
  }
  return (
    <> 
      <div className="formularioContenedor">
        <InputAgregar valorInput={valorInput} setValorInput={setValorInput} />
        <BotonAgregar handleAgregarClick={handleAgregarClick} />
      </div>
      <div>
        <hr className="separador"/>
      </div>
    </>
  )
}

export default Formulario
