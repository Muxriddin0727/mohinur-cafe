import React from "react";

const HomeSection = () => {
  return (
    <section
      id="home"
      className="pt-32 flex flex-col md:flex-row items-center justify-between px-8 pb-32"
    >
      <div className="flex-1">
        <h2 className="text-5xl text-sunset font-bold mb-4">
          Yaxshi Kayfiyat Ulashuvchi <br />
          Shirinliklar Uyi
        </h2>
        <p className="text-lg text-lightColor mb-6">
           Bayram va quvonchli kunlaringiz uchun shirinlik va to'rt kerakmi - unda siz to'gri joyni topib keldingiz. 
        </p>
        <button className="bg-sunset text-white px-6 py-3 rounded hover:bg-jellyBeanBlue transition">
          Discover Food
        </button>
      </div>
      <div className="flex-1 relative mt-8 md:mt-0 w-full h-[400px]">
        <img
          src="/images/cake3.png"
          alt="Food 1"
          className="absolute w-[80%] h-auto rounded object-cover"
          style={{
            animation:
            "imageSwitch 15s steps(1) infinite 0s, rotate 5s linear infinite",
          }}
        />
        <img
          src="/images/cake1.png"
          alt="Food 2"
          className="absolute w-[80%] h-auto rounded object-cover"
          style={{
            animation:
              "imageSwitch 15s steps(1) infinite 5s, rotate 5s linear infinite",
          }}
        />
        <img
          src="/images/cake2.png"
          alt="Food 3"
          className="absolute w-[80%] h-auto rounded object-cover"
          style={{
            animation:
              "imageSwitch 15s steps(1) infinite 10s, rotate 5s linear infinite",
          }}
        />
      </div>
    </section>
  );
};

export default HomeSection;
