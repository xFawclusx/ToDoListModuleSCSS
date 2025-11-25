import React, { useState } from 'react'
import '../estilos/TextoTarea.scss'

const TextoTarea = ({texto, handleCheckboxChange}) => {
  
  return (
    <div className='textoTarea'>
      <input className="check" type="checkbox" checked={texto.completada} onChange={handleCheckboxChange}/>
      <p className={texto.completada ? 'tachado' : ''}>{texto.texto}</p>
    </div>
  )
}

export default TextoTarea
