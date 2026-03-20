import React from"react";
import instragramicon from "../assets/instragram-2-1-logo-svgrepo-com.svg";

import "./footer.css";

export default function Navbar() {
    return (
        <div classname="panelfooter">
          <div classname ="footer-items-text">
            <div classname="footer-panelsubjudul">
                <h3>Hire Me!</h3>
            </div>

            <div classname="gambarfooter">
                <img src={instragramicon}></img>
                </div>
               </div>
              </div>
            );
        }