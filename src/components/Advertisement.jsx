import React from 'react'

const Advertisement = ({ url }) => {
  return (
    <section>
      <img src={url} alt="advertisement" className="w-full h-full" />
    </section>
  )
}

export default Advertisement
