import React from "react";
import style from "../CSS/card.module.css";
const Card = ({title,image,desc,color,color2}) => {
  return (
    <div className={style.card} style={{ background: color }}>
      <div className={style.circle} style={{background:color2}}>
        <img className={style.image} src={image} alt="" />
      </div>
      <div className={style.title}>{title}</div>
      <div className={style.desc}>{desc}</div>

      <button className={style.button} style={{ color }}>
        Learn More
      </button>
    </div>
  );
};

export default Card;
