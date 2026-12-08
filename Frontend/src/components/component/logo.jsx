// import { AcademicCapIcon  } from "@heroicons/react/24/outline";
import { GraduationCap } from "@phosphor-icons/react";
function Logo()
{
    return(
        <>
     {/* <AcademicCapIcon

        className="h-8 w-8 text-blue-600"
      /> */}
       <GraduationCap
        size={32}
        weight="duotone"
        className="text-blue-600"
      />

      <span className="text-xl font-bold text-slate-800">
     Learnix
      </span>
      </>
    )
}
export default Logo;
