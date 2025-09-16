import React from 'react'

function MensajeError({errores}) {
  return (
    <div>
      {errores.map((error, index) => (
        <p key={index} style={{color: 'red'}}>{error}</p>
      ))}
    </div>
  )
}

export default MensajeError
