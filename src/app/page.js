import HeroSlider from "@/components/HeroSlider";
import MostSavedLessons from "@/components/MostSavedLessons";
import WhyLearningMatters from "@/components/WhyLearningMatters";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full
       ">
       {/* Fewtured section nedd nassysary */}
         <HeroSlider></HeroSlider>
         <WhyLearningMatters></WhyLearningMatters>
       <MostSavedLessons></MostSavedLessons>
    </div>
  );
}
