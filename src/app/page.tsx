import React from "react";
import Image from "next/image";

const HomePage: React.FC = () => {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">Welcome to Computer Accessories</h2>
      <p className="mb-6">Best place to buy your gadgets and accessories</p>
      <div className="flex justify-center">
        <Image
          src="/cf.jpeg"
          alt="Computer Accessories"
          width={400}
          height={200}
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
};

export default HomePage;
