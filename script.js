// Typing Effect
const text = "AI/ML & Web Developer";
let i = 0;
const speed = 100;

function typeWriter() {
    if(i < text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}
typeWriter();

// GSAP Entrance Animations
gsap.from(".section h2", {duration:1, y:50, opacity:0, stagger:0.3});
gsap.from(".skill-card", {duration:1, y:50, opacity:0, stagger:0.2});
gsap.from(".project-card", {duration:1, y:50, opacity:0, stagger:0.2});

// Tilt effect for cards
const tilts = document.querySelectorAll('.tilt');
tilts.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width/2;
        const centerY = rect.height/2;
        const rotateX = ((y - centerY)/centerY) * 10;
        const rotateY = ((x - centerX)/centerX) * 10;
        card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = 'rotateX(0deg) rotateY(0deg)'; });
});
