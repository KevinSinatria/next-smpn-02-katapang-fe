import Image from "next/image";

export default function TitleGaleri() {
  return (
    <div className="relative w-full h-56 overflow-hidden">
      <Image
        src={"/bggaleri.png"}
        alt="Latar belakang galeri aktivitas Dukat"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 " />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
        <h1 className="text-xl md:text-4xl font-bold">
          Galeri Foto Aktivitas Dukat
        </h1>
        <div className="text-sm md:text-base mb-2">
          Yuk, lihat lebih dalam tentang Dukat
        </div>
      </div>
    </div>
  );
}
