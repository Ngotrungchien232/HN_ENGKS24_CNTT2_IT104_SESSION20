import { useState, useRef, useEffect } from "react";

function Modal() {
  const [showModal, setShowModal] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showModal && inputRef.current) {
      inputRef.current.focus(); 
    }
  }, [showModal]);

  return (
    <div>
      <h1>Ứng dụng React với Modal và Focus Input</h1>
      <button onClick={() => setShowModal(true)}>Mở Modal</button>

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <h2>Đăng nhập</h2>
            <input
              ref={inputRef}
              type="text"
              placeholder="Nhập tên người dùng"
            />
            <br />
            <br />
            <button onClick={() => setShowModal(false)}>Đóng</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Modal;
