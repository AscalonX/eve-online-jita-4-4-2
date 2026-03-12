import Link from "next/link";

interface TopMenuItemProps {
  title: string;
  pageRef: string;
}

export default function TopMenuItem({ title, pageRef }: TopMenuItemProps) {
  return (
    <Link 
      href={pageRef} 
      className="text-gray-700 font-bold hover:text-blue-600 transition-colors"
    >
      {title}
    </Link>
  );
}