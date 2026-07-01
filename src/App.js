import Title from "./components/Title";
import Greeting from './components/Greeting';
import Counter from './components/Counter';
import Button from './components/Button';
import { useState } from 'react';



function App() {
  //logic
  const [userName, setUserName] = useState("")

  const handleButtonClick = (data) => {
    console.log("event호출!!", data); 
    setUserName(data)   
  }

  // view 
  return (
    <div className="App">
      Hello React
      <Title />
      <Greeting userName = {userName}/>
      <Button onButtonClick={handleButtonClick} />      
      <Greeting userName="김민성"/>
      <Greeting userName="김상호"/>
      <Greeting userName="김승연"/>
      <Greeting userName="노태호"/>
      <Counter/>
    </div>
  );
}

export default App;