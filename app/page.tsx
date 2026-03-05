import Image from "next/image";
import RegisterPage from "./register/page";
export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] font-sans">
      <RegisterPage/>
    </div>
  );
}
