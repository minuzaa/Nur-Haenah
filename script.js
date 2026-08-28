/* =========================================
   OPEN WEBSITE
========================================= */

function openWebsite() {

    const opening =
        document.getElementById("opening");

    const main =
        document.getElementById("mainContent");


    opening.style.display = "none";

    main.classList.add("visible");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    createCelebration();

}



/* =========================================
   POPUP DATA
========================================= */

const messages = {

    1: {

        icon: "♡",

        title: "Sebuah pesan",

        text:
            "Semoga di umur yang baru ini, " +
            "kamu selalu menemukan alasan untuk " +
            "tersenyum. Jangan lupa kalau kamu " +
            "adalah seseorang yang berharga."

    },


    2: {

        icon: "✦",

        title: "Sebuah rahasia",

        text:
            "Rahasianya adalah... website ini " +
            "dibuat sambil mikirin kamu. Jadi kalau " +
            "ada bagian yang terlalu manis, " +
            "anggap saja memang sengaja."

    },


    3: {

        icon: "✿",

        title: "Sebuah harapan",

        text:
            "Semoga semua hal yang kamu inginkan " +
            "perlahan datang kepadamu. Semoga " +
            "langkahmu selalu dipertemukan dengan " +
            "orang-orang dan hal-hal yang baik."

    }

};



/* =========================================
   OPEN CARD
========================================= */

function openCard(number) {

    const popup =
        document.getElementById("popup");

    const icon =
        document.getElementById("popupIcon");

    const title =
        document.getElementById("popupTitle");

    const text =
        document.getElementById("popupText");


    const data =
        messages[number];


    icon.innerHTML =
        data.icon;

    title.innerHTML =
        data.title;

    text.innerHTML =
        data.text;


    popup.classList.add("active");


    createParticles(12);

}



/* =========================================
   CLOSE POPUP
========================================= */

function closePopup() {

    document
        .getElementById("popup")
        .classList.remove("active");

}



/* =========================================
   CLOSE POPUP OUTSIDE
========================================= */

document
    .getElementById("popup")
    .addEventListener(
        "click",
        function(event) {

            if (
                event.target === this
            ) {

                closePopup();

            }

        }
    );



/* =========================================
   ENVELOPE
========================================= */

function openLetter() {

    const envelope =
        document.getElementById("envelope");

    const surprise =
        document.getElementById("surprise");


    envelope.classList.add("open");


    setTimeout(() => {

        surprise.classList.add("show");


        surprise.scrollIntoView({
            behavior: "smooth"
        });


        createCelebration();

    }, 700);

}



/* =========================================
   FLOATING PARTICLES
========================================= */

function createParticle() {

    const container =
        document.getElementById("floating");


    const item =
        document.createElement("div");


    item.className =
        "float-item";


    const symbols = [
        "♡",
        "♥",
        "✦",
        "✧",
        "✿"
    ];


    item.innerHTML =
        symbols[
            Math.floor(
                Math.random() *
                symbols.length
            )
        ];


    item.style.left =
        Math.random() * 100 + "vw";


    item.style.fontSize =
        (Math.random() * 15 + 10)
        + "px";


    item.style.animationDuration =
        (Math.random() * 3 + 4)
        + "s";


    container.appendChild(item);


    setTimeout(() => {

        item.remove();

    }, 7000);

}


setInterval(
    createParticle,
    900
);



/* =========================================
   CELEBRATION
========================================= */

function createCelebration() {

    for (
        let i = 0;
        i < 25;
        i++
    ) {

        setTimeout(
            createParticle,
            i * 60
        );

    }

}



/* =========================================
   SMALL PARTICLE BURST
========================================= */

function createParticles(amount) {

    for (
        let i = 0;
        i < amount;
        i++
    ) {

        setTimeout(
            createParticle,
            i * 80
        );

    }

}