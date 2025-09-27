// src/app/page.tsx
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 relative">
      
      {/* Profile Pic - Top Left */}
      <img
        src="/Natasha.jpg"   // 👈 apni photo ka naam (public/natasha.jpg)
        alt="Natasha Mobeen"
        className="absolute top-4 left-4 w-24 h-24 rounded-full border-2 border-gray-700 object-cover shadow-md"
      />

      {/* Natasha Mobeen */}
      <h1 className="text-4xl font-bold text-black">Natasha Mobeen</h1>

      {/* Description */}
      <p className="mt-4 max-w-xl text-center text-gray-700 text-lg">
        I am a generative and creative person who loves exploring new ideas,  
        transforming imagination into reality, and continuously learning.  
        Passionate about growth, creativity, and building meaningful projects.
      </p>
    </div>
  );
}
