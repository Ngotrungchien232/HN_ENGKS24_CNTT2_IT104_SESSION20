import { useState, useEffect } from "react";

function Timer() {

  const [count, setCount] = useState(0);

  useEffect(() => {
 
    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1); 
    }, 1000);


    return () => {
      clearInterval(intervalId); 
      console.log("Timer đã được dọn dẹp!");
    };
  }, []); 


  return (
    <div>
      <h2>Bộ đếm thời gian</h2>
      <p>Giá trị: {count}</p>
    </div>
  );
}

export default Timer;
