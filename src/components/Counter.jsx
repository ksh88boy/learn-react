import React, { useEffect, useState } from 'react'

const Counter = () => {
  // logic
  // let count = 0;
  const [count, setCount] = useState(0);

  // const [name, setName] = useState("");

  const handleIncrease = () => {
    // +1버튼 클릭시 로직  
    console.log("click!!");
    // count = count + 1;
    // count += 1;
    setCount(count+1); // 가장 마지막에 실행됨 
  }

  const handleDecrease = () => {
    setCount(count-1);
    // setCount((prev) => prev-1);

    // 과제: count의 최소값 0으로 셋팅해서 동작하게 수정하기 
    // if(count) > 0 ?

  }

  // state 변경 감지해주는 함수: useEffect 
  useEffect(() => {
    // count의 값이 변경 됐을 때 
    console.log("🚀 ~ handleIncrease ~ count:", count);
  }, [count])

  // view
  return (    
    <div style={{backgroundColor: "pink", padding: "12px"}}>
    <h1> {count} </h1>
    <button type="button" onClick={handleIncrease}>+1</button>
    <button type="button" onClick={handleDecrease}>-1</button>
    </div>
  )
} 

export default Counter