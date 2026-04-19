import React from 'react';
import storyImg from '../../assets/About/story.png'; 

const AboutStory = () => {
  return (
    // Removed max-w constraints from the section to allow full-screen width
    <section className="bg-white py-24 px-0 w-full overflow-hidden">
      {/* Changed max-w-7xl to max-w-full to remove the "box" effect.
          Added pl-6 md:pl-20 to keep the left text aligned with your navbar 
          while letting the right side (image) breathe.
      */}
      <div className="max-w-full flex flex-col md:flex-row items-center gap-16 md:gap-0">
        
        {/* Left Side: Spacing adjusted to align with site margins */}
        <div className="w-full md:w-[50%] space-y-10 px-6 md:px-20">
          <h2 className="text-[45px] font-extrabold text-[#001f3f]">
            Our Story
          </h2>
          
          <div className="space-y-6 text-[#43474F] leading-relaxed text-lg font-medium">
            <p>
              Founded in 1999, Petrofast Engineers emerged from a singular vision: to bridge the gap between complex engineering requirements and precision manufacturing. What started as a focused workshop has evolved into a powerhouse of industrial innovation.
            </p>
            <p>
              For over two decades, we have dedicated ourselves to the mastery of metallurgy and mechanical integrity. Our journey has been defined by a relentless pursuit of perfection, ensuring that every bolt, nut, and customized fastener leaving our facility meets the most stringent global benchmarks.
            </p>
          </div>

          <div className="flex gap-x-16 pt-6">
            <div className="space-y-1.5">
              <span className="text-5xl font-extrabold text-[#8B4513]">
                25+
              </span>
              <p className="text-[16px] uppercase tracking-[0.2em] font-bold text-slate-500">
                Years of Heritage
              </p>
            </div>
            <div className="space-y-1.5">
              <span className="text-5xl font-extrabold text-[#8B4513]">
                5000+
              </span>
              <p className="text-[16px] uppercase tracking-[0.2em] font-bold text-slate-500">
                Project Deliveries
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Image container now takes 50% of screen width */}
        <div className="w-full md:w-[50%] relative">
          <img 
            src={storyImg} 
            alt="Technical Engineering Blueprint" 
            // FIX: Changed h-[600px] to h-auto and removed object-cover to show the full technical drawing
            className="w-full h-auto shadow-2xl" 
          />
          
          
        </div>

      </div>
    </section>
  );
};

export default AboutStory;