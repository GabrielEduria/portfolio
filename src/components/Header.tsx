import Button from "../components/Button";
import ImageSpinner from "../components/ImageSpinner";
import TextDesign from "./TextDesign";

const Header = () => {
  return (
   <div className="flex items-stretch gap-1.5 sm:gap-3 mt-5 max-w-full sm:pb-1 z-4">
        <ImageSpinner
          src={"/images/myPicture.jpg"}
          alt="My Picture"
          className="w-22 h-auto sm:w-32 sm:h-auto aspect-square flex-shrink-0"
          imgClassName="w-full h-auto object-cover rounded-xl"
        />
      <div className="flex-1 min-w-0 ">
        <div className="flex items-start justify-between relative ">
          <h1 className="text-[25px]  xs:text-3xl sm:text-5xl 
          font-extrabold leading-tight truncate max-w-[100%] text-wrap min-w-0">
            Gabriel Eduria
          </h1> 
        </div>
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] sm:text-xs [word-spacing:0.08em] text-gray-600 dark:text-white">
          <span>📍 Manila, Philippines</span>
          {/* Availability badge: pulsing green dot */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 dark:border-gray-600 px-1.5 py-px text-gray-600 dark:text-gray-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
            </span>
            Available for work
          </span>
        </div>

      <div className="flex flex-wrap items-center pl-0.5 pt-1">
        <span className="text-xs sm:text-sm pb-0.5 [word-spacing:0.08em]"><TextDesign variant="role">AI Engineer with Full Stack Background</TextDesign><span className="mx-1.5 text-gray-500">|</span><TextDesign variant="skill">React · Python · n8n Automations</TextDesign></span>
      </div>

        <div className="flex gap-2 text-[11px] sm:text-xs pt-0.5 sm:pt-1 text-wrap">
          <Button 
            href="mailto:gabrielezekieleduria@gmail.com"           >
            <i className="fa-solid fa-envelope pr-2"></i>
            Email Me
          </Button>

          <Button 
            href="https://wa.me/639672534399?text=Hi!">
            <i className="fa-solid fa-message pr-2"></i>
            Message me
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Header;
