import React from "react";
import About from "./About"; 
import SkillsSection from "./ui/SkillsSection";

const SnapScrollPage: React.FC = () => {
  return (
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      {/* Section 1 */}
      <section className="h-screen snap-start">
        <About />
      </section>

      {/* Section 2 */}
      <section className="h-screen snap-start">
        <SkillsSection />
      </section>

      {/* Section 3 */}
      <section className="h-screen snap-start flex items-center justify-center bg-purple-900">
        <h1 className="text-5xl text-white font-bold">Page 3</h1>
      </section>

      {/* Section 4 */}
      <section className="h-screen snap-start flex items-center justify-center bg-blue-900">
        <h1 className="text-5xl text-white font-bold">Page 4</h1>
      </section>
    </div>
  );
};

export default SnapScrollPage;
