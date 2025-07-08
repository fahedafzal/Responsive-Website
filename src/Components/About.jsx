import React from 'react';
import aboutimage from '../images/about.png';
function About() {
  return (
    <div id ="about">
        <div className='about-image'>
      <img src={aboutimage} alt=''/>
        </div> 
        <div className='about-text'>
            <h1>LEARN MORE ABOUT US</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos dolor tempo
                ribus aliquam dicta quibusdam officia voluptatem esse, totam doloremque
                us atque nulla nihil earum. Quaerat, accusamus!</p> 
                <button>READ MORE </button>
        </div>
    </div>
  );
}

export default About;