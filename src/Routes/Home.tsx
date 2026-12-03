import { Motion } from "../components/index.js";
import BentoGrid from "../bento/BentoGrid.jsx";
import { Header, Footer } from "../components/index.js";

const Home = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <div className="absolute top-0 z-[-2] min-h-full w-full bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

      <div className="w-full max-w-[880px] px-2 sm:px-6 lg:px-8 mx-auto z-10">
        <Motion>
          <Header />
          <BentoGrid />
          <Footer />
        </Motion>
      </div>
    </div>
  );
};

export default Home;







