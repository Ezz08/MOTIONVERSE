// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);


// Initialize Lenis
const lenis = new Lenis();

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);


// COLORS
const colors = [
    "#ffffff",
    "#b8a1ff",
    "#ffb4a2",
    "#a5e8d5",
    "#ffd580",
    "#a8c7ff"
];


// =================================
// HERO LETTER SPLIT
// =================================

const heroTitle = document.querySelector(".hero h1");

const heroText = heroTitle.innerHTML;

heroTitle.innerHTML = heroText
    .split("<br>")
    .map((line) => {
        return [...line].map((char) => {
            return `<span>${char}</span>`;
        }).join("");
    })
    .join("<br>");


// =================================
// HERO LETTER ANIMATION
// =================================

gsap.fromTo(".hero h1 span",

    {
        color: "#353535"
    },

    {
        color: "#ffffff",
        stagger: 0.07,
        duration: 1.5,
        ease: "elastic.out"
    }

);


// =================================
// HERO HOVER ANIMATION
// =================================

const heroLetters = document.querySelectorAll(".hero h1 span");

heroLetters.forEach((letter) => {

    letter.addEventListener("mouseenter", () => {

        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        gsap.to(letter, {
            scale: 0.5,
            color: randomColor,
            duration: 0.4,
            ease: "power1.out"
        });

    });

    letter.addEventListener("mouseleave", () => {

        gsap.to(letter, {
            scale: 1,
            duration: 1.5,
            ease: "elastic.out(1, 0.4)"
        });

    });

});


// =================================
// HORIZONTAL CARDS
// =================================

const cardsSection = document.querySelector(".cards-section");
const cardsTrack = document.querySelector(".cards-track");


// Calculate Horizontal Distance
const scrollDistance = () => {
    return cardsTrack.scrollWidth - window.innerWidth;
};


// Hide cards initially
gsap.set(cardsTrack, {
    x: window.innerWidth
});


// Cards Animation
gsap.to(cardsTrack, {

    x: () => -scrollDistance(),

    ease: "none",

    scrollTrigger: {
        trigger: cardsSection,
        start: "top top",
        end: () => `+=${scrollDistance() + window.innerWidth}`,
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true
    }
});


gsap.fromTo(".card",

    {
        scale: 0.85,
        rotateY: 15,
        opacity: 0
    },

    {
        scale: 1,
        rotateY: 0,
        opacity: 1,

        stagger: 0.15,
        ease: "power2.out",

        scrollTrigger: {
            trigger: cardsSection,
            start: "top top",
            end: () => `+=${scrollDistance() + window.innerWidth}`,
            scrub: 1
        }
    }
);


// =================================
// ZOOM SCENE
// =================================

const zoomScene = document.querySelector(".zoom-scene");

const splitTop = document.querySelector(".split-top");
const splitBottom = document.querySelector(".split-bottom");


// Create Zoom Timeline
const zoomTimeline = gsap.timeline({

    scrollTrigger: {

        trigger: zoomScene,

        start: "top top",
        end: "+=1800",

        pin: true,

        pinSpacing: true,

        scrub: 1,

        invalidateOnRefresh: true
    }

});


// Move top text away
zoomTimeline.to(splitTop, {

    x: -500,
    y: -250,

    opacity: 0,

    ease: "power3.out"

}, 0);


// Move bottom text away
zoomTimeline.to(splitBottom, {

    x: 500,
    y: 250,

    opacity: 0,

    ease: "power3.out"

}, 0);


// =================================
// GALLERY ANIMATION
// =================================

const galleryImages = gsap.utils.toArray(".gallery-image");

galleryImages.forEach((image, index) => {

    const direction = index % 2 === 0 ? -1 : 1;

    gsap.fromTo(image,

        {
            z: -300,
            scale: 0.8,
            opacity: 1,

            y: 30,
            rotateZ: direction * 2
        },

        {
            z: 0,
            scale: 1,
            opacity: 1,

            y: -30,
            rotateZ: direction * -2,

            ease: "power3.out",

            scrollTrigger: {
                trigger: image,
                start: "top bottom",
                end: "bottom top",
                scrub: 3
            }
        }

    );

});


// =================================
// FINAL CREDITS - LETTER REVEAL
// =================================

const creditLines = gsap.utils.toArray(".credits-text p");


// Wrap each letter inside a span
creditLines.forEach((line) => {

    const text = line.textContent;

    line.innerHTML = [...text].map((char) => {
        if (char === " ") return "&nbsp;";
        return `<span>${char}</span>`;
    }).join("");

});


creditLines.forEach((line) => {

    const letters = line.querySelectorAll("span");

    const randomColor = () => {
        return colors[Math.floor(Math.random() * colors.length)];
    };

    gsap.to(letters, {

        color: () => randomColor(),

        stagger: {
            each: 0.07,
        },

        ease: "bounce.out",

        scrollTrigger: {
            trigger: line,
            start: "top 85%",
            toggleActions: "play none none reverse"
        }

    });

});