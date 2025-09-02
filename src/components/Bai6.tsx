import { useState, useRef, useEffect } from "react";
import "./Bai6.css";

export default function Bai6() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  return (
    <div className="app-container">
      <h2>Ứng dụng React với Modal và Focus Input</h2>
      <button className="btn-open" onClick={() => setOpen(true)}>
        Mở Modal
      </button>

      {open && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Đăng nhập</h3>
            <input ref={inputRef} type="text" placeholder="Nhập tên người dùng" />
            <button className="btn-close" onClick={() => setOpen(false)}>
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
