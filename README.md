# Adnex auto 

<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

:root {

    --primary-red: #D32F2F; /* Dark Reddish-Orange */

    --black: #0a0a0a;

    --dark-grey: #1a1a1a;

    --white: #ffffff;

}

* { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Arial Black', sans-serif; }

body { background-color: var(--black); color: var(--white); scroll-behavior: smooth; line-height: 1.6; }

/* Header */

header {

    display: flex; justify-content: space-between; align-items: center;

    padding: 20px 5%; background: rgba(0, 0, 0, 0.95);

    position: fixed; width: 100%; z-index: 1000; border-bottom: 2px solid var(--primary-red);

}

.logo { font-size: 2rem; font-weight: 900; color: var(--primary-red); letter-spacing: 5px; }

nav ul { display: flex; list-style: none; gap: 20px; }

nav a { text-decoration: none; color: #ddd; font-size: 0.8rem; text-transform: uppercase; transition: 0.3s; }

nav a:hover { color: var(--primary-red); }

/* Parallax Effects */

.parallax-hero {

    height: 100vh;

    background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('hero-bg.jpg') no-repeat fixed center/cover;

    display: flex; justify-content: center; align-items: center;

}

.parallax-cars {

    background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('cars-parallax.jpg') no-repeat fixed center/cover;

}

.brand-name { font-size: 8rem; color: var(--primary-red); letter-spacing: 15px; }

/* Sections */

.section-padding { padding: 100px 8%; text-align: center; }

.heading { font-size: 3rem; color: var(--primary-red); margin-bottom: 40px; text-transform: uppercase; }

.dark-bg { background-color: #050505; }

.grid-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; }

/* Cards */

.card { background: var(--dark-grey); padding: 25px; border-radius: 5px; border: 1px solid #333; transition: 0.3s; }

.card:hover { transform: translateY(-10px); border-color: var(--primary-red); box-shadow: 0 0 15px var(--primary-red); }

.card-image { height: 200px; background-color: #222; margin-bottom: 20px; border-radius: 3px; background-size: cover; background-position: center; }

/* Button Styles */

button {

    background: var(--primary-red); color: white; border: none;

    padding: 12px 25px; font-weight: bold; cursor: pointer; text-transform: uppercase; width: 100%;

}

button:hover { background: #ff4500; }

.submit-btn { margin-top: 30px; font-size: 1.2rem; padding: 20px; }

.glass { background: rgba(26, 26, 26, 0.8); backdrop-filter: blur(10px); }

.inquiry-container { max-width: 700px; margin: 0 auto; border: 1px dashed var(--primary-red); padding: 40px; }

#cart-items-list { list-style: none; margin-bottom: 20px; text-align: left; }

let selectionItems = [];

function addToCart(itemName) {
    selectionItems.push(itemName);
    updateSelectionUI();
    
    // Smooth scroll update for the count
    const countSpan = document.getElementById('cart-count');
    countSpan.innerText = selectionItems.length;
    countSpan.style.color = "#FF4500";
    setTimeout(() => { countSpan.style.color = "white"; }, 500);
}

function updateSelectionUI() {
    const listElement = document.getElementById('cart-items-list');
    
    if (selectionItems.length === 0) {
        listElement.innerHTML = "

No items selected yet.

";
    } else {
        listElement.innerHTML = selectionItems.map((item, index) => `
            


                ${item}
                REMOVE
            


        `).join('');
    }
}

function removeItem(index) {
    selectionItems.splice(index, 1);
    document.getElementById('cart-count').innerText = selectionItems.length;
    updateSelectionUI();
}

function submitToEmail() {
    if (selectionItems.length === 0) {
        alert("Please select at least one product before submitting.");
        return;
    }

    const recipient = "adnant.t636@gmail.com";
    const subject = "ADNEX Website Inquiry - Product Selection List";
    const messageBody = "Hello ADNEX Team,\n\nI am interested in the following products listed on your website:\n\n" + 
                        selectionItems.map((item, i) => (i + 1) + ". " + item).join("\n") + 
                        "\n\nPlease provide me with more details and pricing.\n\nThank you.";

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageBody)}`;
}


    <title>ADNEX | Premium Imports, JCB & Outdoor Gear</title>

    <link rel="stylesheet" href="style.css">

</head>

<body>

    <header>

        <div class="logo">ADNEX</div>

        <nav>

            <ul>

                <li><a href="#home">Home</a></li>

                <li><a href="#about">About</a></li>

                <li><a href="#jcb-equipment">JCB & Equipment</a></li>

                <li><a href="#cars">Premium Cars</a></li>

                <li><a href="#accessories">Outdoor Accessories</a></li>

                <li class="cart-link"><a href="#selection">Selection (<span id="cart-count">0</span>)</a></li>

            </ul>

        </nav>

    </header>

    <section id="home" class="parallax-hero">

        <div class="hero-content">

            <h1 class="brand-name">ADNEX</h1>

            <p class="tagline">HEAVY MACHINERY • LUXURY 4x4 • TOURING GEAR</p>

        </div>

    </section>

    <section id="about" class="section-padding">

        <div class="container">

            <h2 class="heading">ABOUT ADNEX</h2>

            <p class="description">Leading the industry in Oman for over 12 years. We specialize in the import and supply of high-performance JCB machinery, premium luxury 4x4 vehicles, and world-class outdoor touring accessories.</p>

        </div>

    </section>

    <section id="jcb-equipment" class="section-padding dark-bg">

        <h2 class="heading">JCB & HEAVY EQUIPMENT</h2>

        <div class="grid-container">

            <div class="card">

                <div class="card-image jcb-bg"></div>

                <h3>JCB Backhoe Loader</h3>

                <button onclick="addToCart('JCB Backhoe Loader')">Add to Selection</button>

            </div>

            <div class="card">

                <div class="card-image excavator-bg"></div>

                <h3>JCB Excavator</h3>

                <button onclick="addToCart('JCB Excavator')">Add to Selection</button>

            </div>

        </div>

    </section>

    <section id="cars" class="parallax-cars">

        <div class="container section-padding">

            <h2 class="heading white-text">PREMIUM 4x4 IMPORTS</h2>

            <div class="grid-container">

                <div class="card glass">

                    <div class="card-image jeep-bg"></div>

                    <h3>Jeep Wrangler JL</h3>

                    <button onclick="addToCart('Jeep Wrangler JL')">Add to Selection</button>

                </div>

                <div class="card glass">

                    <div class="card-image suv-bg"></div>

                    <h3>Luxury SUV (Range Rover/Vogue)</h3>

                    <button onclick="addToCart('Luxury SUV')">Add to Selection</button>

                </div>

            </div>

        </div>

    </section>

    <section id="accessories" class="section-padding">

        <h2 class="heading">OUTDOOR TOURING ACCESSORIES</h2>

        <div class="grid-container">

            <div class="card">

                <div class="card-image tent-bg"></div>

                <h3>Roof Top Tents</h3>

                <button onclick="addToCart('Roof Top Tent')">Add to Selection</button>

            </div>

            <div class="card">

                <div class="card-image recovery-bg"></div>

                <h3>Recovery Boards & Gear</h3>

                <button onclick="addToCart('Recovery Gear')">Add to Selection</button>

            </div>

            <div class="card">

                <div class="card-image chair-bg"></div>

                <h3>Camping Furniture</h3>

                <button onclick="addToCart('Camping Furniture')">Add to Selection</button>

            </div>

            <div class="card">

                <div class="card-image fridge-bg"></div>

                <h3>Portable Car Fridge</h3>

                <button onclick="addToCart('Portable Car Fridge')">Add to Selection</button>

            </div>

        </div>

    </section>

    <section id="selection" class="section-padding dark-bg">

        <div class="inquiry-container">

            <h2 class="heading">YOUR SELECTION LIST</h2>

            <ul id="cart-items-list">

                <p>No items selected yet.</p>

            </ul>

            <button class="submit-btn" onclick="submitToEmail()">SUBMIT INQUIRY TO ADNEX</button>

        </div>

    </section>

    <footer>

        <p>&copy; 2026 ADNEX. Professional Machinery & Automotive Solutions.</p>

    </footer>

    <script src="script.js"></script>

</body>

</html>

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://adnex-world.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6e59f132-c573-4870-b460-1a4bedac556e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
