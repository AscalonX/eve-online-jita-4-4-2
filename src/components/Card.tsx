import Image from "next/image";

interface CardProps {
  venueName: string;
  imgSrc: string;
}

export default function Card({ venueName, imgSrc }: CardProps) {
  return (
    <div className="group border border-zinc-700 bg-zinc-800 rounded-sm overflow-hidden w-72 shadow-lg transition-all duration-200 hover:border-orange-500 hover:shadow-orange-500/10">
      <div className="relative h-48 w-full grayscale-[30%] group-hover:grayscale-0 transition-all duration-300">
        <Image src={imgSrc} alt={venueName} fill style={{ objectFit: "cover" }} />
      </div>
      <div className="p-4 bg-zinc-800 border-t border-zinc-700">
        <p className="text-zinc-100 font-semibold tracking-wide group-hover:text-orange-500 transition-colors">
          {venueName}
        </p>
      </div>
    </div>
  );
}