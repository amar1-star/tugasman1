import React from "react";
import gambar from "../assets/Amar.jpeg";
import "./Hero.css";

export default function Hero() {
    return (
        <section>
            <div classname="Heropanel">
                <div classname="itemflex">
                <div>Assalamu'alaikum,saya fayad</div>
                </div>
                <div classname="itemflex">
                  <img classname="gambar" src={gambar}></img>
                </div>
            </div>
         </section>
        );
       }
