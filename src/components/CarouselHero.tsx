import Image from "next/image";
import { Carousel } from "./ui/carousel";
import CarouselHeroStats from "./CarouselHeroStats";

type State = {
  students: number;
  teachers: number;
  classes: number;
};

type HeadMasters = {
  name: string;
  image_url: string;
  welcoming_sentence: string;
};

async function getDataState(): Promise<State[]> {
  try {
    const res = await fetch("https://api.smpn2katapang.sch.id/school-stats", {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error("Gagal mengambil data statistik:", res.statusText);
      return [];
    }

    const result = await res.json();
    return result.data || [];
  } catch (error) {
    console.error("Error fetching data:", error);
    return [];
  }
}

async function GetHeadmasters(): Promise<HeadMasters | null> {
  try {
    const res = await fetch(
      "https://api.smpn2katapang.sch.id/headmasters/current"
    );

    if (!res.ok) {
      console.error("Gagal mengambil data headmaster:", res.statusText);
      return null;
    }

    const responseJson = await res.json();
    return responseJson.data || null;
  } catch (error) {
    console.error("Terjadi error di GetHeadmasters:", error);
    return null;
  }
}

export default async function CarouselHero() {
  const [statsArray, headmaster] = await Promise.all([
    getDataState(),
    GetHeadmasters(),
  ]);

  const stats: State = statsArray[0] ?? {
    students: 0,
    teachers: 0,
    classes: 0,
  };

  if (!headmaster) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        Data Kepala Sekolah tidak dapat dimuat.
      </div>
    );
  }

  return (
    <div className="relative z-20 flex justify-center items-center lg:mt-15 ">
      <Carousel className=" relative z-20 lg:w-90 md:w-90 sm:w-80 w-80 sm:ml-5">
        <div className="flex items-center justify-center sm:w-90 lg:h-150 md:h-100 h-auto ">
          
            <Image
              src={headmaster.image_url}
              alt={`Foto ${headmaster.name}`}
              width={1200}
              height={1200}
              className="w-full h-auto object-contain rounded-lg hidden lg:block"
            />
        </div>
        {/* <CarouselPrevious />
        <CarouselNext /> */}
        <CarouselHeroStats
          students={stats.students}
          teachers={stats.teachers}
          classes={stats.classes}
        />
      </Carousel>
    </div>
  );
}