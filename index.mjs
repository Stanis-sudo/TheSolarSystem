import express from 'express';
import fetch from 'node-fetch';
const planets = (await import('npm-solarsystem')).default;
const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));


const imageMap = {
    Mercury: 'https://solarsystem.nasa.gov/system/stellar_items/image_files/2_feature_1600x900_mercury.jpg',
    Venus: 'https://solarsystem.nasa.gov/system/downloadable_items/1082_PIA00271_detail.jpg',
    Earth: 'https://solarsystem.nasa.gov/system/stellar_items/image_files/4_earth.jpg',
    Mars: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Mars_-_August_30_2021_-_Flickr_-_Kevin_M._Gill.png/960px-Mars_-_August_30_2021_-_Flickr_-_Kevin_M._Gill.png',
    Jupiter: 'https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/p/i/a/0/PIA02873.jpg?w=1920&h=1080&fit=clip&crop=faces%2Cfocalpoint&auto=format%2Ccompress',
    Saturn: 'https://solarsystem.nasa.gov/system/resources/detail_files/14379_IMG003379.jpg',
    Uranus: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg',
    Neptune: 'https://solarsystem.nasa.gov/system/stellar_items/image_files/90_feature_1600x900_4.jpg',
    Pluto: 'https://science.nasa.gov/wp-content/uploads/2024/03/pluto-new-horizons-pia20291-16x9-1.jpg',
};


// app.get('/', (req, res) => {
// //    res.send('Hello Express app!')
//     res.render('index');
// });

app.get('/', async (req, res) => {
    let apiKey = "7756a1e81f817c186cf57294e1c19b37b49c54b8f34e7c499ee0ce5cd86cd16e";
    let url = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&featured=true&query=solar-system`;
    let response = await fetch(url);
    let data = await response.json();
    let randomImage = data.urls.full;
    res.render("index", { "image": randomImage })
});

app.get('/nasa', async (req, res) => {
    console.log("nasa route hit");
    let apiKey = "9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD";
    const today = new Date().toLocaleDateString('en-CA');
    let url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${today}`;
    let response = await fetch(url);
    let data = await response.json();
    let podImage = data.url;
    console.log(data);
    res.render("nasa", { "podImage": podImage, "podTitle": data.title, "podDescription": data.explanation, "podCopyright": data.copyright, "podDate": data.date });
});

// app.get('/earth', (req, res) => {
//  res.render('earth')
// });

// app.get('/earth', (req, res) => {
//  let planetEarth = planets.getEarth();
//  console.log(planetEarth);
//  //res.render('earth');
// //  res.render('earth', {"propertyName":planetEarth}); Same as below
// res.render('earth', {planetEarth});
// });

// app.get('/mars', (req, res) => {
//  let planetMars = planets.getMars();
//  console.log(planetMars);
// res.render('mars', {planetMars});
// });

app.get('/planet', (req, res) => {
    let planetName = req.query.planetName;
    let planetInfo = planets[`get${planetName}`]();
    // Override image safely
    planetInfo = {
        ...planetInfo,
        image: imageMap[planetName] || planetInfo.image
    };
    //console.log(planetInfo);
    res.render('planet', { planetInfo, planetName });
});


app.listen(3000, () => {
    console.log('server started');
});
