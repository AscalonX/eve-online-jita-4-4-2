import Banner from "@/components/Banner";
import Card from "@/components/Card";

export default function Home() {
  return (
    <main>
      <Banner />
      <div className="flex flex-wrap gap-6 p-8 items-center justify-center">
        <Card venueName="The Bloom Pavilion" imgSrc="/img/1.png" />
        <Card venueName="Spark Space" imgSrc="/img/2.jpeg" />
        <Card venueName="The Grand Table" imgSrc="/img/3.jpg" />
      </div>
    </main>
  );
}