import React from "react";
import Card from "./components/Card";

const App = () => {
  const arr = [
    {
      title: "Sedan",
      desc: "Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.",
      image: "./car1.svg",
      color: "#f45e27",
      color2: "#521a06",
      id:1
    },
    {
      title: "SUVS",
      desc: "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.",
      image: "./car2.svg",
      color: "#096e6e ",
      color2: "#002323 ",
      id:2
    },
    {
      title: "Luxury",
      desc: "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.",
      image: "./car3.svg",
      color: "#053222",
      color2: "#011c13",
      id:3
    },
  ];
  return (
    <div className="wrapper roboto-condensed-f1 ">
      <div className="card-container">
        {arr.map((a) => (
          <Card {...a} key={a.id} />
        ))}
      </div>
    </div>
  );
};

export default App;
