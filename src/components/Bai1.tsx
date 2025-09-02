import { useState } from "react";

export default function Bai1() {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div>
      <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Nhập vào đây"
      />
      {value.length > 5 && (
        <p className="error">Chuỗi nhập vào dài hơn 5 ký tự!</p>
      )}
    </div>
  );
}
