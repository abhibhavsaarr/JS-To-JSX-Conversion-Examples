import React from 'react'
import './CssCard.css';
import AbhishekImage from '../assets/images/AbhishekImage.jpg';

export default function CssCard() {
  return (

    <div className='cardContainer'>

      <div className='card'>

        <div className='imageCard'>

          <img
            className='cardImage'
            src={AbhishekImage} 
           
            alt="Abhishek Image"
          />

        </div>

        <div className='cardContent'>

          <h2>Abhishek Bhavsar</h2>

          <p><strong>Age:</strong> 30 yrs</p>
          <p><strong>Intern:</strong> At NITS</p>
          <p><strong>Mobile:</strong> 9371869593</p>
          <p><strong>Address:</strong> Mhasrul, Nashik</p>

        </div>

      </div>

    </div>
  )
}

 /*In React JSX, curly brackets {} are used whenever you want to insert JavaScript inside JSX.
            because AbhishekImage is a JavaScript variable after import.Hence used curly brackets in src
            And curly brackets Enter JavaScript mode inside JSX
            Note-**Common Things That Use {} -
            Variables(variable names),Image src-ex.-<img src={AbhishekImage} />,Inline CSS-ex.-<div style={{ color: 'red' }}>,
            Expressions-ex.-<p>{10 + 5}</p>,
            Function Calls-ex.-function greet(){
            return "Hello";
            }
            <h1>{greet()}</h1>,
            Conditional Rendering-ex.-{isLoggedIn ? <h1>Welcome</h1> : <h1>Login</h1>},
            Arrays / map()-ex.-{names.map((item) => (
            <p>{item}</p>
             ))},
             Dynamic className Names-ex.-<div className={myclassName}></div>,
            Dynamic Attributes-ex.-<input type={inputType} />
            
            Things that DO NOT need {}

            Normal strings:

           <h1>Hello</h1>

           <img alt="Image"/>

             <div className="card"></div>

             because these are plain text values.
             Dynamic className names
             Dynamic means:
            className name changes using JavaScript.
            Ex.-const myclassName = "card";

            <div className={myclassName}></div>
            React evaluates the variable and becomes:

             <div className="card"></div>
             Important Understanding

            You should:

            ✅ Write in React:

             className="card"

             React itself will automatically render:

            className="card"

            in the actual webpage DOM.
            What React does internally

             React converts JSX into real HTML DOM elements.

             So:

           <div className="card"></div>

           finally becomes actual browser HTML:

           <div className="card"></div>
           because browsers understand:

            className

            not className.
            
            Dynamic attributes

           Dynamic means:

           attribute value changes using JavaScript.
           Example
           const imagePath = "photo.jpg";

           <img src={imagePath} />

            React evaluates the variable and becomes:

             <img src="photo.jpg" />
             Another example
             const link = "https://google.com";

             <a href={link}>Google</a>

             React evaluates and becomes:

             <a href="https://google.com">Google</a>
             
             
             
             Simple Rules for Common Imports in React
Thing	                              Example	     Need Import?
React component from src	           Navbar.js	✅ Yes
CSS file from src	                    App.css	    ✅ Yes
Image inside src	                    photo.jpg	✅ Yes
Image inside public	                    /photo.jpg	❌ No
JavaScript function/module from src	     math.js	✅ Yes
JSON inside src	                         data.json	✅ Yes
npm package/library	                bootstrap, react-icons	✅ Yes
Fonts from Google CDN	            <link> in HTML	❌ No
Local font inside src	            font.ttf	✅ Yes
Video inside src	               video.mp4	✅ Yes
Video inside public	               /video.mp4	❌ No
SVG inside src	                          logo.svg	✅ Yes
Static file inside public	           /file.pdf	❌ No


Case 1 — Image inside public folder ✅ then use this-
<img src="/photo.jpg" />

No import needed.

Case 2 — Image inside src folder ❌ then use this-
import photo from '../images/photo.jpg';

<img src={photo} />

Why to use case 2?

Files inside src are processed by Webpack/Babel.

React needs import statements to:

bundle images
optimize them
generate final paths*/