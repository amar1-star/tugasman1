import React from "react"
import gambarportofolio from "../assets/gambar1.webp";
import "./portofolio.css";

export default function Navbar() {
  return (
    <div className="panelportofolio">
      <div classname="panelportofolio-items-gambar">
        <div classname="panelportofolio -panelsubjudul">
          <h3>portofolio saya</h3>
       </div>
      <div classname="gamabarportofolio">
        <img src={gambarportofolio}></img>
        </div>
       <div classname="gambarportofolio">
         <img src={gambarportofolio}></img>
         </div>
        <div classname= "gamabarportofolio">
          <img src={gambarportofolio}></img>
        </div>
        <div classname="gambarportofolio">
          <img src={gambarportofolio}></img>
        </div>
      </div>
    </div>
  );
}
  

