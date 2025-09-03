import React, { useState } from "react";

function CheckStringLength() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
      <input
        type="text"
        placeholder="Nhập vào đây"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {text.length > 5 && <p> Chuỗi nhập vào dài hơn 5 ký tự!</p>}
    </div>
  );
}

export default CheckStringLength;
