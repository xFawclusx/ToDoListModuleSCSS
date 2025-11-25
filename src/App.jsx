import { useEffect, useState } from 'react'
import './estilos/App.scss'
import ListaTareas from './componentes/ListaTareas'
import { FaExpand, FaCompress, FaSun, FaMoon } from 'react-icons/fa';

function App() {
  const [tareas, setTareas] = useState([]);
  const [esPantallaCompleta, setEsPantallaCompleta]= useState(false)
  const [temaOscuro, setTemaOscuro] = useState(true)
  const agregarTarea = (nuevaTarea) => {
    setTareas([{texto: nuevaTarea, completada: false}, ...tareas]);
  };
  const eliminarTarea = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas.splice(index, 1);
    setTareas(nuevasTareas);
  };
  const completarTarea = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].completada = !nuevasTareas[index].completada;
    // Reordena: incompletas primero, completadas después
    nuevasTareas.sort((a, b) => a.completada - b.completada);
    setTareas(nuevasTareas);
  }
  const togglePantallaCompleta = ()=>{
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setEsPantallaCompleta(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setEsPantallaCompleta(false);
      }
    }
  }
  useEffect(()=>{
    const handleCambio= ()=>{
      setEsPantallaCompleta(!!document.fullscreenElement)
    }
    document.addEventListener("fullscreenchange", handleCambio)
    return ()=>document.removeEventListener("fullscreenchange", handleCambio)
  },[])

  const toggleTema = ()=>{
    setTemaOscuro(!temaOscuro)
    alert(`Tema Cambiado...`)
  }

  return (
    <>
    <div className='app'>
      <div className='titulo'>
        <h1>ToDoList v1.0</h1>
        <div className="botones-header">
          <button className='expandir' onClick={toggleTema} title="Cambiar Tema">
            {temaOscuro ? <FaSun /> : <FaMoon />}
          </button>
          <button className='expandir' onClick={togglePantallaCompleta} title="Pantalla Completa">
            {esPantallaCompleta ? <FaCompress /> : <FaExpand />}
          </button>
        </div>
      </div>
      <div className="contenedorGeneral">
      <ListaTareas tareas={tareas} agregarTarea={agregarTarea} eliminarTarea={eliminarTarea} completarTarea={completarTarea} />
      </div>
    </div>
    </>
  )
}

export default App
