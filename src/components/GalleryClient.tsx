"use client";

import Image from "next/image";
import Link from "next/link";

type Album = {
  id: number;
  thumbnail_url: string;
  name: string;
  slug: string;
  photo_count: number;
};

export default function GalleryClient({
  initialData,
}: {
  initialData: Album[];
}) {
  const dataAlbum = initialData;

  return (
    <section className="w-full px-3 py-12 md:px-50">
      <div className="mx-auto max-w-8xl">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dataAlbum.map((album) => (
            <Link
              key={album.id}
              href={`/galeri/${album.slug}`}
              className="group block overflow-hidden rounded-2xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[5/3] overflow-hidden">
                {album.thumbnail_url ? (
                  <Image
                    src={album.thumbnail_url}
                    alt={album.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gray-200">
                    <span className="text-sm text-gray-500">No Image</span>
                  </div>
                )}
                <span className="absolute top-3 right-3 z-10 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {album.photo_count} foto
                </span>
              </div>
              <div className="p-4">
                <h3 className="truncate text-sm font-bold text-gray-800 transition-colors duration-300 group-hover:text-[#F96701]">
                  {album.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
        <div className="flex w-full justify-end items-center">
          <Link
            href={"/galeri"}
            className="bg-[#F96701] hover:bg-[#F94700] text-white px-4 py-2 rounded-md mt-8"
          >
            Lebih lanjut galeri
          </Link>
        </div>
      </div>
    </section>
  );
}
