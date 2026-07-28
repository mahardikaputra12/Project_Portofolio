document.addEventListener("DOMContentLoaded", function () {
    const gameStage = document.getElementById("gameStage");
    const gameCard = document.getElementById("gameCard");
    const heroPanel = document.getElementById("heroPanel");
    const profileFigure = heroPanel?.querySelector(".profile-figure");
    const profileImage = profileFigure?.querySelector("img");

    if (gameStage && gameCard) {
        gameStage.addEventListener("mousemove", (event) => {
            const rect = gameStage.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateY = ((x - centerX) / centerX) * 12;
            const rotateX = -((y - centerY) / centerY) * 10;

            gameCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        gameStage.addEventListener("mouseleave", () => {
            gameCard.style.transform = "rotateX(-12deg) rotateY(18deg)";
        });
    }

    if (heroPanel && profileFigure && profileImage) {
        heroPanel.addEventListener("mousemove", (event) => {
            const rect = heroPanel.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateY = ((x - centerX) / centerX) * 6;
            const rotateX = -((y - centerY) / centerY) * 4;

            profileImage.style.transform = `translateZ(6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        heroPanel.addEventListener("mouseleave", () => {
            profileImage.style.transform = "translateZ(6px)";

            // Tambahan Formspree untuk form kontak
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault(); 
        
        const data = new FormData(contactForm);
        
        try {
            const response = await fetch(contactForm.action, {
                method: contactForm.method,
                body: data,
                headers: { 'Accept': 'application/json' }
            });
            
            if (response.ok) {
                alert("Pesan berhasil dikirim! Nanti gw balas ya.");
                contactForm.reset(); 
            } else {
                alert("Waduh, ada masalah pas ngirim pesan.");
            }
        } catch (error) {
            alert("Gagal mengirim pesan. Coba lagi nanti.");
        }
    });
}
        });
    }
});
