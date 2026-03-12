export default function Banner() {
  return (
    <div 
      className="relative w-full h-80 bg-zinc-900 flex flex-col items-center justify-center text-zinc-100 bg-no-repeat bg-center bg-cover border-b-4 border-orange-500"
      style={{ backgroundImage: `url('/img/gc33txctcisd1.jpeg')` }} 
    >
      {/* Darker zinc overlay for that industrial shadow look */}
      <div className="absolute inset-0 bg-zinc-900/75"></div>
      
      <div className="relative z-10 flex flex-col items-center justify-center text-center p-6">
        <h1 className="text-4xl font-extrabold tracking-tight uppercase text-zinc-50">
          where every event finds its venue
        </h1>
        <p className="text-lg mt-4 max-w-2xl text-zinc-300 font-medium">
          Finding the perfect venue has never been easier. Whether it&apos;s a wedding,
          corporate event, or private party, we connect people to the perfect place.
        </p>
      </div>
    </div>
  );
}