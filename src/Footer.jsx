import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedinIn, faGithub, faInstagram, faGoodreads } from '@fortawesome/free-brands-svg-icons';
import { faCode } from '@fortawesome/free-solid-svg-icons';


import "./Footer.css";

function Footer() {
  return (
      <div className="HomePage-footer">
        <div className="Footer">
            <div className="Footer-flaticon">
                Icons made by <a href="https://www.flaticon.com/authors/smashicons" title="Smashicons">Smashicons</a>
            </div>
            <div className="Footer-links">
                <a href="https://www.linkedin.com/in/ellen-fiscina-43043a162/" target="_blank">
                    <FontAwesomeIcon widthAuto icon={faLinkedinIn} size="lg" />
                </a>
                <a href="https://github.com/ellfiscina" target="_blank">
                    <FontAwesomeIcon widthAuto icon={faGithub} size="lg" />
                </a>
                <a href="https://profile.codersrank.io/user/ellfiscina" target="_blank">
                    <FontAwesomeIcon widthAuto icon={faCode} size="lg" />
                </a>
                <a href="https://www.instagram.com/ellfiscina/" target="_blank">
                    <FontAwesomeIcon widthAuto icon={faInstagram} size="lg" />
                </a>
                <a href="https://www.goodreads.com/user/show/72451233-ellen-fiscina" target="_blank">
                    <FontAwesomeIcon widthAuto icon={faGoodreads} size="lg" />
                </a>
            </div>
        </div>
    </div>
  )
}

export default Footer;