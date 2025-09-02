import { useState, useEffect } from "react";

export default function PageTitle() {
  const [name, setName] = useState("");

  useEffect(() => {
    document.title = name ? `Xin chào, ${name}` : "Trang web của bạn";
  }, [name]);

  return (
    <div>
      <h1>Chào mừng bạn đến với ứng dụng của chúng tôi!</h1>
      <label>Nhập tên của bạn: </label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
      <p>Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường trên</p>
    </div>
  );
}
