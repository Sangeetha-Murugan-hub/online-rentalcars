const slides = [
     {
        title: "MAHINDRA",
        image: "Images/",
        bg: "#4a4a4a",
        cards: [
            { title: "Transmission", subtitle: "Manual", desc: "Manual control over gear shifts, ideal for performance driving." },
            { title: "Energy Mode", subtitle: "Petrol", desc: "Smooth, quiet performance with quick acceleration." },
            { title: "Seating Capacity", subtitle: "5 Adults", desc: "Perfect for families or small groups." }
        ]
    },
    {
        title: "SKODA",
        image: "Images/image 69.jpg",
        bg: "#7b8c2d",
        cards: [
            { title: "Transmission", subtitle: "Manual", desc: "Manual control over gear shifts, ideal for performance driving." },
            { title: "Energy Mode", subtitle: "Petrol", desc: "Smooth, quiet performance with quick acceleration." },
            { title: "Seating Capacity", subtitle: "5 Adults", desc: "Perfect for families or small groups." }
        ]
    },
    {
        title: "BMW",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/2020_BMW_X5_xDrive45e_M_Sport_Automatic_3.0_Front.jpg/640px-2020_BMW_X5_xDrive45e_M_Sport_Automatic_3.0_Front.jpg",
        bg: "#1a1a1a",
        cards: [
            { title: "Transmission", subtitle: "Automatic", desc: "Seamless gear changes with minimal effort." },
            { title: "Energy Mode", subtitle: "Hybrid", desc: "Eco-friendly with powerful performance." },
            { title: "Seating Capacity", subtitle: "5 Adults", desc: "Luxury seating for long journeys." }
        ]
    },
    {
        title: "AUDI",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/2021_Audi_Q5_S_Line_Front.jpg/640px-2021_Audi_Q5_S_Line_Front.jpg",
        bg: "#4a4a4a",
        cards: [
            { title: "Transmission", subtitle: "Automatic", desc: "Sporty feel with precision control." },
            { title: "Energy Mode", subtitle: "Diesel", desc: "High torque for long drives." },
            { title: "Seating Capacity", subtitle: "5 Adults", desc: "Comfort and elegance in one." }
        ]
    }
];

let currentIndex = 0;
const titleEl = document.getElementById("carTitle");
const imgEl = document.getElementById("carImage");
const cardsEl = document.getElementById("infoCards");
const carouselEl = document.getElementById("carousel");

function renderSlide(index) {
    const slide = slides[index];
    carouselEl.style.background = slide.bg;
    titleEl.textContent = slide.title;
    imgEl.classList.add("hide");

    setTimeout(() => {
        imgEl.src = slide.image;
        imgEl.classList.remove("hide");
        imgEl.classList.add("show");
    }, 300);

    cardsEl.innerHTML = slide.cards.map(card => `
        <div class="card">
            <h3>${card.title}</h3>
            <strong>${card.subtitle}</strong>
            <p>${card.desc}</p>
        </div>
    `).join("");
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    renderSlide(currentIndex);
}
function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    renderSlide(currentIndex);
}

renderSlide(currentIndex);





const reviews = document.getElementById('reviews');
    const cards = document.querySelectorAll('.c-card');
    let activeIndex = 0;

    function showCard(index) {
      cards.forEach(c => c.classList.remove('active'));
      cards[index].classList.add('active');
      const cardWidth = cards[0].offsetWidth + 30; // width + gap
      reviews.style.transform = `translateX(${-index * cardWidth + 100}px)`; 
      activeIndex = index;
    }

    cards.forEach((card, i) => {
      card.addEventListener('click', () => showCard(i));
    });

    // show first card by default
    showCard(0);

     const items = document.querySelectorAll('.accordion-item');

    items.forEach(item => {
      const header = item.querySelector('.accordion-header');
      header.addEventListener('click', () => {
        // Close all other items
        items.forEach(i => {
          if (i !== item) i.classList.remove('active');
        });
        // Toggle current item
        item.classList.toggle('active');
      });
    });


    document.addEventListener("DOMContentLoaded", function () {
  const carsMenu = document.getElementById("carsMenu");
  const dropdown = carsMenu.parentElement;
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  // Restore open state across pages
  if (sessionStorage.getItem("carsMenuOpen") === "true") {
    dropdown.classList.add("open");
  }

  // Toggle dropdown
  carsMenu.addEventListener("click", function (e) {
    e.preventDefault();
    dropdown.classList.toggle("open");
    sessionStorage.setItem("carsMenuOpen", dropdown.classList.contains("open"));
  });

  // Close when clicking outside
  document.addEventListener("click", function (e) {
    if (!dropdown.contains(e.target) && e.target !== carsMenu) {
      dropdown.classList.remove("open");
      sessionStorage.setItem("carsMenuOpen", false);
    }
  });

  // Toggle hamburger menu
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
});


    