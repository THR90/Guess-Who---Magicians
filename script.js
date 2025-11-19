const gallery = document.getElementById('gallery');
const folder = 'images/';

// Liste over billeder - tilføj flere efter behov
const billeder = [
    'Criss Angel.jpg',
    'David Blaine.jpg',
    'David Copperfield.jpg',
    'Lea Kyle.jpg',
    'Dynamo.jpg',
    'Harry Houdini.jpg',
    'Juan Tamariz.jpg',
    'Kristen Johnson.jpg',
    'Lance Burton.jpg',
    'Mac King.jpg',
    'Penn Jillette.jpg',
    'Ricky Jay.jpg',
    'Melinda Saxe.jpg',
    'Roy Horn.jpg',
    'Shin Lim.jpg',
    'Siegfried Fischbacher.jpg',
    'Teller.jpg'
];

billeder.forEach(file => {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = folder + file;

    // Lav navnet pænere
    const name = file.split('.')[0];
    const navn = name.charAt(0).toUpperCase() + name.slice(1);
    const caption = document.createElement('div');
    caption.textContent = navn;

    card.appendChild(img);
    card.appendChild(caption);

    // Klik-event: skifter mellem "clicked" og normal
    card.addEventListener('click', () => {
        card.classList.toggle('clicked');  // <-- toggle skifter til/fra
    });

    gallery.appendChild(card);
});

