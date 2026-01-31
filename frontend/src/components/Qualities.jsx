import React from 'react'
import {data} from '../restApi.json'
const Qualities = () => {
  return (
    <>
        <section className='qualities' id='qualities'>
          <div className="container">
            {
              data[0].ourQualities.map(element=>{
                return(
                  <div className='card' key={element.id}>
                      <img src={element.image} alt={element.title} />
                      <p className='title'>{element.title}</p>
  
                      <p>Quality food made with the finest ingredients.</p>
                      <p>Super taste that keeps you coming back.</p>
                      <p>Fast delivery to satisfy your hunger on time.</p>
                  </div>
                )
              })
            }
          </div>
        </section>
    </>
  )
}

export default Qualities
