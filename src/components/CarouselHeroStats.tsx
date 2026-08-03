"use client";
import CountUp from "./CountUp";

type CarouselHeroStatsProps = {
  students: number;
  teachers: number;
  classes: number;
};

// Pure client component: only responsible for the animated counters.
// It receives already-fetched numbers as props — it never fetches anything
// itself, so there's no CORS concern here at all.
export default function CarouselHeroStats({
  students,
  teachers,
  classes,
}: CarouselHeroStatsProps) {
  return (
    <>
      <div className="absolute z-30 flex flex-col justify-center items-center lg:w-25 lg:h-25 w-20 h-20 mr-5 bg-white border-3 border-[#67866B] lg:top-20 sm:top-4 top-0 -right-3 rotate-15 rounded-2xl ">
        <h1 className="text-[#4D6450] font-bold text-sm lg:text-3xl">
          <CountUp
            from={0}
            to={students}
            separator=","
            direction="up"
            duration={0.4}
            className="count-up-text"
          />
        </h1>
        <h1 className="text-[#4D6450] font-bold lg:text-sm">SISWA</h1>
      </div>
      <div className="absolute z-30 lg:w-25 lg:h-25 w-20 h-20 flex flex-col justify-center items-center mr-5 bg-white border-3 border-[#67866B] lg:top-54 sm:top-40 top-30 -right-6 -rotate-15 rounded-2xl ">
        <h1 className="text-[#4D6450] font-bold text-sm lg:text-3xl">
          <CountUp
            from={0}
            to={teachers}
            separator=","
            direction="up"
            duration={1}
            className="count-up-text"
          />
        </h1>
        <h1 className="text-[#4D6450] font-bold lg:text-sm">GURU</h1>
      </div>
      <div className="absolute z-30 lg:w-25 lg:h-25 w-20 h-20 text-center mr-5 flex flex-col justify-center items-center bg-white border-3 border-[#67866B] sm:top-90 top-60 -right-7 rotate-10 rounded-2xl ">
        <h1 className="text-[#4D6450] font-bold text-sm lg:text-3xl">
          <CountUp
            from={0}
            to={classes}
            separator=","
            direction="up"
            duration={1}
            className="count-up-text"
          />
        </h1>
        <h1 className="text-[#4D6450] font-bold lg:text-sm">Ruang Kelas</h1>
      </div>
    </>
  );
}