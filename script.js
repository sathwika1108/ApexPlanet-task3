// Carousel images (free-to-use example images)
const images = [
  {
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    alt: "Peaceful Lake",
  },
  {
    src: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
    alt: "Forest Trail",
  },
  {
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80",
    alt: "Desert Dunes",
  },
  {
    src: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80",
    alt: "Mountain Peaks",
  },
];

let current = 0;

const carousel = document.getElementById('carousel');
const prevBtn  = document.getElementById('prevBtn');
const nextBtn  = document.getElementById('nextBtn');

// Function to display the image based on "current" index
function showImage(index) {
  carousel.innerHTML = "";
  const img = document.createElement("img");
  img.src = images[index].src;
  img.alt = images[index].alt;
  img.title = images[index].alt;
  carousel.appendChild(img);
}

prevBtn.addEventListener('click', () => {
  current = (current - 1 + images.length) % images.length;
  showImage(current);
});

nextBtn.addEventListener('click', () => {
  current = (current + 1) % images.length;
  showImage(current);
});

// Initial render
showImage(current);

// Keyboard controls for accessibility
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') prevBtn.click();
  if (e.key === 'ArrowRight') nextBtn.click();
});

// -------- Joke API Fetch --------
const jokeBox = document.getElementById('jokeBox');
const jokeBtn = document.getElementById('jokeBtn');

async function fetchJoke() {
  jokeBox.textContent = "Fetching a joke...";
  try {
    
const res = await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode&type=single");
    if (!res.ok) throw new Error("Couldn't get a joke!");
    const data = await res.json();
    jokeBox.innerHTML = `<b>${data.joke}</b><br>${data.punchline}`;
  } catch (err) {
    jokeBox.textContent = "Failed to fetch joke! Try again.";
  }
}

jokeBtn.addEventListener('click', fetchJoke);

// Optionally, fetch a joke on load:
fetchJoke();
