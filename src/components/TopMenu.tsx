import Image from "next/image";
import TopMenuItem from "./TopMenuItem";

export default function TopMenu() {
  return (
    <nav className="flex items-center justify-end w-full h-14 bg-white shadow-md px-4">

      <div className="flex items-center mr-6 text-black">
        <TopMenuItem title="Booking" pageRef="/booking" />
      </div>

      <div className="ml-4 flex items-center border-l pl-6 border-gray-300">
        <Image src="/img/logo.jpeg" alt="Logo" width={100} height={100} />
      </div>
    </nav>
  );
}