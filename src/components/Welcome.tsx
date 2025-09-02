import { useEffect } from "react";

export default function Welcome() {
  useEffect(() => {
    console.log("Welcome component đã render lần đầu");
  }, []);

  return (
    <div>
      <h1>Chào mừng bạn đến với ứng dụng của chúng tôi!</h1>
    </div>
  );
}
