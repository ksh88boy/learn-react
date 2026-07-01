import React from 'react'

const Greeting = ({userName = "사용자"}) => {
  // logic 
  // const userName = "김민성";

  // view
  return (
    <div id='greeting' className='test'>
      <h1>안녕하세요, {userName}</h1>
      <p>오늘도 행복한 하루 되세요! </p>
    </div>
  )
}

export default Greeting