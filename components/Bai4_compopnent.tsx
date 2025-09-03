import React, { useState, useEffect } from "react";

function PageTitle() {
  const [name, setName] = useState("");


  useEffect(() => {
    if (name) {
      document.title = `Xin chào, ${name}!`;
    } else {
      document.title = "Chào mừng bạn đến với trang của chúng tôi!";
    }
  }, [name]); 

  return (
    <div>
      <h2>Chào mừng bạn đến với trang của chúng tôi!</h2>
      <input
        type="text"
        placeholder="Nhập tên..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Tiêu đề trang sẽ thay đổi dựa trên tên bạn nhập.</p>
    </div>
  );
}

export default PageTitle;
