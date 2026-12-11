document.documentElement.classList.add("js");

const translations = {
    en: {
        pageTitle: "Our Love Museum | Ahmed & Victoria Rojas Rios",
        brand: "Our Love Museum <span>♡</span>",
        languageLabel: "Choose language",
        entranceLabel: "An illustrated museum entrance",
        memoryNav: "Memory rooms",
        letterLink: "Love letter",
        musicOff: "♫ Romantic piano: off",
        musicOn: "♫ Romantic piano: on",
        musicError: "Music unavailable",
        heroEyebrow: "A LITTLE WORLD MADE FOR YOU",
        heroTitle: "Our Story,",
        heroEmphasis: "Our Memories",
        heroDescription: "Every picture has a story. Every memory has you.",
        entranceCaption: "Two hearts, one little museum. Come in together.",
        enter: "Open the doors ♡",
        dedication: "Made with love by Ahmed for Victoria Rojas Rios",
        skipEntrance: "Skip to the memories",
        welcomeEyebrow: "OUR LITTLE UNIVERSE",
        welcomeTitle: "Seven rooms, a thousand little feelings",
        welcomeDescription: "Walk through each memory together. The last room holds a little surprise.",
        roomNumber1: "ROOM 01 · OUR ADVENTURE",
        roomTitle1: "A day beneath the pyramids",
        roomText1: "A big sky, ancient wonders, and my favorite person right by my side.",
        roomNumber2: "ROOM 02 · A PORTRAIT OF YOU",
        roomTitle2: "A portrait made with love",
        roomText2: "Every line reminds me of the beauty, warmth, and light you bring into my life.",
        roomNumber3: "ROOM 03 · A LITTLE ART",
        roomTitle3: "Your art-gallery moment",
        roomText3: "Every masterpiece had competition: you, standing there and making the room brighter.",
        roomName3: "My favorite work of art <span aria-hidden=\"true\">♡</span>",
        roomNumber4: "ROOM 04 · SIDE BY SIDE",
        roomTitle4: "My favorite photo of us",
        roomText4: "A silly little selfie, a big smile, and one more moment I get to keep.",
        roomNumber5: "ROOM 05 · THE LITTLE THINGS",
        roomTitle5: "Ordinary days, extraordinary you",
        roomText5: "Even sharing a meal becomes a memory I want to keep forever.",
        roomName5: "Our kind of perfect <span aria-hidden=\"true\">♡</span>",
        roomNumber6: "ROOM 06 · A QUIET MOMENT",
        roomTitle6: "Close, even in a crowd",
        roomText6: "In every little pause, I am happiest when I get to be right beside you.",
        roomName6: "Always my person <span aria-hidden=\"true\">♡</span>",
        roomNumber7: "ROOM 07 · A DREAM FOR TOMORROW",
        roomTitle7: "All the days still waiting for us",
        roomText7: "A little imagined glimpse of the warmth, laughter, and life I hope we keep building together.",
        roomName7: "Our future, one day at a time <span aria-hidden=\"true\">♡</span>",
        photoHint: "Click to see this memory",
        letterEyebrow: "A SECRET ROOM, JUST FOR YOU",
        letterRoomTitle: "One last thing from my heart",
        letterInvite: "Victoria Rojas Rios, tap the envelope to open your letter.",
        openLetter: "Open your letter",
        closeLetter: "Close your letter",
        letterGreeting: "My beautiful Victoria Rojas Rios,",
        letterParagraph1: "I wish I could be beside you right now, holding your hand and looking into your eyes.",
        letterParagraph2: "I made this little museum because our memories deserve a special place. Every photograph reminds me of a moment I wish I could live again.",
        letterParagraph3: "You make my life more beautiful. I love your smile, your personality, your little habits, and all the things that make you uniquely you.",
        letterParagraph4: "I don't promise to be perfect. I promise to keep learning how to love you better, and to treasure every little adventure we share.",
        letterParagraph5: "I love you, Victoria Rojas Rios. My heart is always close to yours.",
        letterSignoff: "Forever yours,<br>Ahmed ❤️",
        finalEyebrow: "THE LAST LITTLE ROOM",
        finalTitle: "Our story is still unfolding",
        finalDescription: "You have seen all our memories. There's one more thing waiting for you.",
        finalProgress: "Visit all seven memory rooms and open your letter to unlock the surprise.",
        finalReady: "Everything is ready. The surprise is yours.",
        surpriseTitle: "And after every adventure, I still choose you.",
        surpriseMessage: "Come here, Victoria Rojas Rios. Your favorite person owes you the biggest hug.",
        footer: "Made with ♡ for Victoria Rojas Rios",
        photoAlt1: "Victoria Rojas Rios posing with the pyramids in the desert",
        photoAlt2: "Graphite portrait of Victoria Rojas Rios",
        photoAlt3: "Victoria Rojas Rios looking at a painting in a gallery",
        photoAlt4: "Ahmed and Victoria Rojas Rios taking a playful selfie together",
        photoAlt5: "Victoria Rojas Rios enjoying a meal",
        photoAlt6: "Ahmed and Victoria Rojas Rios sharing a quiet moment together",
        photoAlt7: "Ahmed, Victoria Rojas Rios, and their child together in a family portrait",
        photoViewer: "Photo viewer",
        closePhoto: "Close photo"
    },
    es: {
        pageTitle: "Nuestro Museo del Amor | Ahmed y Victoria Rojas Rios",
        brand: "Nuestro Museo del Amor <span>♡</span>",
        languageLabel: "Elegir idioma",
        entranceLabel: "Entrada ilustrada al museo",
        memoryNav: "Salas de recuerdos",
        letterLink: "Carta de amor",
        musicOff: "♫ Piano romántico: apagado",
        musicOn: "♫ Piano romántico: encendido",
        musicError: "Música no disponible",
        heroEyebrow: "UN PEQUEÑO MUNDO HECHO PARA TI",
        heroTitle: "Nuestra historia,",
        heroEmphasis: "Nuestros recuerdos",
        heroDescription: "Cada foto tiene una historia. En cada recuerdo estás tú.",
        entranceCaption: "Dos corazones y un pequeño museo. Entremos juntos.",
        enter: "Abrir las puertas ♡",
        dedication: "Hecho con amor por Ahmed para Victoria Rojas Rios",
        skipEntrance: "Ir directamente a los recuerdos",
        welcomeEyebrow: "NUESTRO PEQUEÑO UNIVERSO",
        welcomeTitle: "Siete salas, mil pequeños sentimientos",
        welcomeDescription: "Recorramos juntos cada recuerdo. La última sala guarda una sorpresa.",
        roomNumber1: "SALA 01 · NUESTRA AVENTURA",
        roomTitle1: "Un día bajo las pirámides",
        roomText1: "Un cielo inmenso, maravillas antiguas y mi persona favorita a mi lado.",
        roomNumber2: "SALA 02 · UN RETRATO TUYO",
        roomTitle2: "Un retrato hecho con amor",
        roomText2: "Cada trazo me recuerda la belleza, la calidez y la luz que traes a mi vida.",
        roomNumber3: "SALA 03 · UN POCO DE ARTE",
        roomTitle3: "Tu momento en la galería",
        roomText3: "Cada obra maestra tenía competencia: tú, iluminando la sala con solo estar allí.",
        roomName3: "Mi obra de arte favorita <span aria-hidden=\"true\">♡</span>",
        roomNumber4: "SALA 04 · JUNTOS",
        roomTitle4: "Mi foto favorita de los dos",
        roomText4: "Una selfie divertida, una gran sonrisa y otro momento que puedo guardar.",
        roomNumber5: "SALA 05 · LAS COSAS PEQUEÑAS",
        roomTitle5: "Días normales, tú extraordinaria",
        roomText5: "Hasta compartir una comida se convierte en un recuerdo que quiero guardar para siempre.",
        roomName5: "Nuestra forma de ser perfectos <span aria-hidden=\"true\">♡</span>",
        roomNumber6: "SALA 06 · UN MOMENTO TRANQUILO",
        roomTitle6: "Cerca, incluso entre la gente",
        roomText6: "En cada pequeña pausa, soy más feliz cuando puedo estar a tu lado.",
        roomName6: "Siempre eres mi persona favorita <span aria-hidden=\"true\">♡</span>",
        roomNumber7: "SALA 07 · UN SUEÑO PARA EL FUTURO",
        roomTitle7: "Todos los días que aún nos esperan",
        roomText7: "Una pequeña imagen imaginada del cariño, las risas y la vida que espero que sigamos construyendo juntos.",
        roomName7: "Nuestro futuro, día a día <span aria-hidden=\"true\">♡</span>",
        photoHint: "Haz clic para ver este recuerdo",
        letterEyebrow: "UNA SALA SECRETA SOLO PARA TI",
        letterRoomTitle: "Una última cosa desde mi corazón",
        letterInvite: "Victoria Rojas Rios, toca el sobre para abrir tu carta.",
        openLetter: "Abre tu carta",
        closeLetter: "Cerrar tu carta",
        letterGreeting: "Mi hermosa Victoria Rojas Rios:",
        letterParagraph1: "Ojalá pudiera estar a tu lado ahora mismo, tomarte de la mano y mirarte a los ojos.",
        letterParagraph2: "Creé este pequeño museo porque nuestros recuerdos merecen un lugar especial. Cada fotografía me recuerda un momento que quisiera volver a vivir.",
        letterParagraph3: "Haces mi vida más hermosa. Amo tu sonrisa, tu personalidad, tus pequeñas costumbres y todo lo que te hace única.",
        letterParagraph4: "No prometo ser perfecto. Prometo seguir aprendiendo a amarte mejor y atesorar cada pequeña aventura que compartimos.",
        letterParagraph5: "Te amo, Victoria Rojas Rios. Mi corazón siempre está cerca del tuyo.",
        letterSignoff: "Siempre tuyo,<br>Ahmed ❤️",
        finalEyebrow: "LA ÚLTIMA SALITA",
        finalTitle: "Nuestra historia sigue escribiéndose",
        finalDescription: "Ya has visto todos nuestros recuerdos. Hay una cosa más esperándote.",
        finalProgress: "Visita las siete salas y abre tu carta para descubrir la sorpresa.",
        finalReady: "Todo está listo. ¡La sorpresa es tuya!",
        surpriseTitle: "Después de cada aventura, siempre te elijo a ti.",
        surpriseMessage: "Ven aquí, Victoria Rojas Rios. Tu persona favorita te debe el abrazo más grande.",
        footer: "Hecho con ♡ para Victoria Rojas Rios",
        photoAlt1: "Victoria Rojas Rios posando con las pirámides en el desierto",
        photoAlt2: "Retrato de Victoria Rojas Rios hecho a lápiz",
        photoAlt3: "Victoria Rojas Rios mirando un cuadro en una galería",
        photoAlt4: "Ahmed y Victoria Rojas Rios tomándose una selfie divertida",
        photoAlt5: "Victoria Rojas Rios disfrutando de una comida",
        photoAlt6: "Ahmed y Victoria Rojas Rios compartiendo un momento tranquilo",
        photoAlt7: "Ahmed, Victoria Rojas Rios y su hijo juntos en un retrato familiar",
        photoViewer: "Visor de fotos",
        closePhoto: "Cerrar foto"
    },
    ar: {
        pageTitle: "متحف حبنا | أحمد وفيكتوريا روخاس ريوس",
        brand: "متحف حبنا <span>♡</span>",
        languageLabel: "اختاري اللغة",
        entranceLabel: "مدخل مرسوم للمتحف",
        memoryNav: "غرف الذكريات",
        letterLink: "رسالة حب",
        musicOff: "♫ البيانو الرومانسي: متوقف",
        musicOn: "♫ البيانو الرومانسي: يعمل",
        musicError: "الموسيقى غير متاحة",
        heroEyebrow: "عالم صغير صنعته من أجلك",
        heroTitle: "قصتنا،",
        heroEmphasis: "ذكرياتنا",
        heroDescription: "كل صورة لها حكاية، وفي كل ذكرى أجدكِ.",
        entranceCaption: "قلبان ومتحف صغير. لندخل معاً.",
        enter: "افتحي الأبواب ♡",
        dedication: "صنعه أحمد بحب من أجل فيكتوريا روخاس ريوس",
        skipEntrance: "انتقلي إلى الذكريات",
        welcomeEyebrow: "عالمنا الصغير",
        welcomeTitle: "سبع غرف وألف شعور جميل",
        welcomeDescription: "لنعش كل ذكرى معاً. في الغرفة الأخيرة مفاجأة صغيرة.",
        roomNumber1: "الغرفة ٠١ · مغامرتنا",
        roomTitle1: "يوم تحت ظلال الأهرامات",
        roomText1: "سماء واسعة وعجائب قديمة وأحب إنسانة بجانبي.",
        roomNumber2: "الغرفة ٠٢ · صورتكِ",
        roomTitle2: "صورة رُسمت بكل حب",
        roomText2: "تذكرني كل لمسة بجمالك ودفئك والنور الذي تضيفينه إلى حياتي.",
        roomNumber3: "الغرفة ٠٣ · لمسة من الفن",
        roomTitle3: "لحظتكِ في المعرض",
        roomText3: "كان لكل لوحة تحفة تنافسها: أنتِ، تضيئين المكان بمجرد وجودك.",
        roomName3: "أجمل لوحة في عيني <span aria-hidden=\"true\">♡</span>",
        roomNumber4: "الغرفة ٠٤ · جنباً إلى جنب",
        roomTitle4: "صورتي المفضلة لنا",
        roomText4: "صورة مرحة وابتسامة كبيرة ولحظة أخرى أحتفظ بها في قلبي.",
        roomNumber5: "الغرفة ٠٥ · التفاصيل الصغيرة",
        roomTitle5: "أيام عادية وأنتِ استثنائية",
        roomText5: "حتى مشاركة وجبة معكِ تصبح ذكرى أريد الاحتفاظ بها إلى الأبد.",
        roomName5: "لحظاتنا البسيطة المثالية <span aria-hidden=\"true\">♡</span>",
        roomNumber6: "الغرفة ٠٦ · لحظة هادئة",
        roomTitle6: "قريبان حتى وسط الزحام",
        roomText6: "في كل لحظة هادئة، أسعد ما أكون حين أكون بجانبكِ.",
        roomName6: "ستبقين دائماً حبيبتي <span aria-hidden=\"true\">♡</span>",
        roomNumber7: "الغرفة ٠٧ · حلم للغد",
        roomTitle7: "كل الأيام الجميلة التي تنتظرنا",
        roomText7: "لمحة من خيالنا عن الدفء والضحكات والحياة التي أتمنى أن نبنيها معاً.",
        roomName7: "مستقبلنا، خطوة بخطوة <span aria-hidden=\"true\">♡</span>",
        photoHint: "اضغطي لمشاهدة هذه الذكرى",
        letterEyebrow: "غرفة سرية من أجلكِ وحدك",
        letterRoomTitle: "كلمة أخيرة من قلبي",
        letterInvite: "فيكتوريا روخاس ريوس، اضغطي على الظرف لفتح رسالتكِ.",
        openLetter: "افتحي رسالتكِ",
        closeLetter: "أغلقي رسالتكِ",
        letterGreeting: "فيكتوريا روخاس ريوس الجميلة،",
        letterParagraph1: "أتمنى لو كنت بجانبك الآن، أمسك يدك وأنظر إلى عينيك.",
        letterParagraph2: "صنعت هذا المتحف الصغير لأن ذكرياتنا تستحق مكاناً مميزاً. تذكرني كل صورة بلحظة أتمنى لو أعيشها من جديد.",
        letterParagraph3: "تجعلين حياتي أجمل. أحب ابتسامتك وشخصيتك وعاداتك الصغيرة وكل ما يجعلك أنتِ.",
        letterParagraph4: "لا أعدك أن أكون مثالياً. أعدك أن أواصل تعلّم كيف أحبك بشكل أفضل، وأن أعتز بكل مغامرة صغيرة نتشاركها.",
        letterParagraph5: "أحبكِ يا فيكتوريا روخاس ريوس. قلبي دائماً قريب من قلبك.",
        letterSignoff: "لكِ إلى الأبد،<br>أحمد ❤️",
        finalEyebrow: "الغرفة الصغيرة الأخيرة",
        finalTitle: "قصتنا ما زالت تُكتب",
        finalDescription: "رأيتِ كل ذكرياتنا. وما زالت هناك مفاجأة بانتظاركِ.",
        finalProgress: "زوري غرف الذكريات السبع وافتحي رسالتكِ لتكتشفي المفاجأة.",
        finalReady: "كل شيء جاهز. المفاجأة لكِ!",
        surpriseTitle: "بعد كل مغامرة، سأظل أختاركِ أنتِ.",
        surpriseMessage: "تعالي يا فيكتوريا روخاس ريوس. الشخص الذي تحبينه مدين لكِ بأكبر عناق.",
        footer: "صُنع بكل الحب ♡ لفيكتوريا روخاس ريوس",
        photoAlt1: "فيكتوريا روخاس ريوس تتألق في الصحراء أمام الأهرامات",
        photoAlt2: "صورة مرسومة بالفحم لفيكتوريا روخاس ريوس",
        photoAlt3: "فيكتوريا روخاس ريوس تتأمل لوحة في معرض فني",
        photoAlt4: "أحمد وفيكتوريا روخاس ريوس يلتقطان صورة سيلفي مرحة معاً",
        photoAlt5: "فيكتوريا روخاس ريوس تستمتع بوجبة",
        photoAlt6: "أحمد وفيكتوريا روخاس ريوس يتشاركان لحظة هادئة",
        photoAlt7: "أحمد وفيكتوريا روخاس ريوس وطفلهما معاً في صورة عائلية",
        photoViewer: "عارض الصور",
        closePhoto: "إغلاق الصورة"
    }
};

const languageSelect = document.getElementById("languageSelect");
const enterButton = document.getElementById("enterMuseum");
const hero = document.querySelector(".hero");
const museum = document.getElementById("museum");
const musicButton = document.getElementById("musicButton");
const envelopeButton = document.getElementById("envelopeButton");
const loveLetter = document.getElementById("loveLetter");
const surprise = document.getElementById("surprise");
const finalProgress = document.getElementById("finalProgress");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");
const allRooms = [...document.querySelectorAll("[data-room]")];
const visitedRooms = new Set();
let currentLanguage = "en";
let musicContext;
let musicTimer;
let musicEnabled = false;
let musicStarting = false;
let noteIndex = 0;
let letterIsOpen = false;

function changeLanguage(language) {
    currentLanguage = translations[language] ? language : "en";
    const words = translations[currentLanguage];

    document.title = words.pageTitle;
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("arabic", currentLanguage === "ar");

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        if (words[key] !== undefined) {
            element.innerHTML = words[key];
        }
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        element.setAttribute("aria-label", words[element.dataset.i18nAriaLabel]);
    });

    document.querySelectorAll(".memory-frame").forEach((frame, index) => {
        const alt = words[`photoAlt${index + 1}`];
        frame.querySelector("img").alt = alt;
    });

    musicButton.textContent = musicEnabled ? words.musicOn : words.musicOff;
    languageSelect.setAttribute("aria-label", words.languageLabel);
    musicButton.setAttribute("aria-label", musicEnabled ? words.musicOn : words.musicOff);
    lightbox.setAttribute("aria-label", words.photoViewer);
    closeLightbox.setAttribute("aria-label", words.closePhoto);
    envelopeButton.setAttribute("aria-expanded", String(letterIsOpen));
    envelopeButton.querySelector("[data-i18n]").textContent =
        letterIsOpen ? words.closeLetter : words.openLetter;
    languageSelect.value = currentLanguage;
    updateSurpriseAvailability();
}

languageSelect.addEventListener("change", (event) => {
    changeLanguage(event.target.value);
});

function playPianoNote(midiNote, startTime, duration, volume) {
    const frequency = 440 * Math.pow(2, (midiNote - 69) / 12);
    const noteGain = musicContext.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.034 * volume, startTime + 0.028);
    noteGain.gain.exponentialRampToValueAtTime(0.009 * volume, startTime + 0.34);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    noteGain.connect(musicContext.destination);

    [1, 2, 3].forEach((partial, index) => {
        const oscillator = musicContext.createOscillator();
        const partialGain = musicContext.createGain();
        oscillator.type = index === 0 ? "triangle" : "sine";
        oscillator.frequency.value = frequency * partial;
        partialGain.gain.value = index === 0 ? 0.76 : index === 1 ? 0.19 : 0.045;
        oscillator.connect(partialGain);
        partialGain.connect(noteGain);
        oscillator.start(startTime);
        oscillator.stop(startTime + duration + 0.03);
    });
}

function playNextPianoPhrase() {
    if (!musicContext || musicContext.state !== "running") return;
    const progression = [
        { bass: 36, chord: [48, 55, 60, 64], melody: [72, 76, 79, 76, 74, 72, 67, 69] },
        { bass: 33, chord: [45, 52, 57, 60], melody: [69, 72, 76, 72, 71, 69, 64, 67] },
        { bass: 29, chord: [41, 48, 53, 57], melody: [69, 72, 77, 76, 72, 69, 67, 65] },
        { bass: 31, chord: [43, 50, 55, 59], melody: [67, 71, 74, 76, 74, 71, 69, 67] }
    ];
    const step = noteIndex % 8;
    const bar = progression[Math.floor(noteIndex / 8) % progression.length];
    const now = musicContext.currentTime;

    if (step === 0) {
        playPianoNote(bar.bass, now, 3.2, 0.45);
        bar.chord.forEach((note, index) => {
            playPianoNote(note, now + index * 0.045, 2.5, 0.24);
        });
    }

    playPianoNote(bar.melody[step], now, 1.85, 0.62);
    if (step % 2 === 1) {
        playPianoNote(bar.chord[(step + 1) % bar.chord.length] + 12, now, 1.35, 0.18);
    }
    noteIndex = (noteIndex + 1) % (progression.length * 8);
}

async function startMusic() {
    if (musicEnabled || musicStarting) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
        musicButton.textContent = translations[currentLanguage].musicError;
        return;
    }

    musicStarting = true;
    try {
        musicContext = musicContext || new AudioContext();
        await musicContext.resume();
        musicEnabled = true;
        musicButton.setAttribute("aria-pressed", "true");
        musicButton.setAttribute("aria-label", translations[currentLanguage].musicOn);
        musicButton.textContent = translations[currentLanguage].musicOn;
        playNextPianoPhrase();
        window.clearInterval(musicTimer);
        musicTimer = window.setInterval(playNextPianoPhrase, 720);
    } catch (error) {
        console.error("Could not start the piano soundtrack.", error);
        musicButton.textContent = translations[currentLanguage].musicError;
    } finally {
        musicStarting = false;
    }
}

function stopMusic() {
    musicEnabled = false;
    musicStarting = false;
    window.clearInterval(musicTimer);
    musicTimer = undefined;
    if (musicContext && musicContext.state === "running") {
        musicContext.suspend();
    }
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", translations[currentLanguage].musicOff);
    musicButton.textContent = translations[currentLanguage].musicOff;
}

musicButton.addEventListener("click", () => {
    if (musicEnabled) {
        stopMusic();
    } else {
        startMusic();
    }
});

enterButton.addEventListener("click", () => {
    if (!hero.classList.contains("entering")) {
        hero.classList.add("entering");
        enterButton.disabled = true;
        startMusic();
        const revealDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? 50
            : 2400;
        window.setTimeout(() => {
            museum.classList.remove("hidden");
            museum.scrollIntoView({ behavior: "smooth" });
            enterButton.disabled = false;
        }, revealDelay);
    }
});

document.querySelector(".skip-link").addEventListener("click", () => {
    museum.classList.remove("hidden");
});

allRooms.forEach((room) => {
    room.addEventListener("mouseenter", () => visitedRooms.add(room.dataset.room));
    room.addEventListener("focusin", () => visitedRooms.add(room.dataset.room));
});

const roomObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            visitedRooms.add(entry.target.dataset.room);
            entry.target.classList.add("room-visible");
        }
    });
    updateSurpriseAvailability();
}, { threshold: 0.25 });
allRooms.forEach((room) => roomObserver.observe(room));

function updateSurpriseAvailability() {
    const allMemoriesVisited = visitedRooms.size === allRooms.length;
    const endingIsReady = allMemoriesVisited && letterIsOpen;
    finalProgress.textContent = endingIsReady
        ? translations[currentLanguage].finalReady
        : translations[currentLanguage].finalProgress;

    if (endingIsReady && surprise.classList.contains("hidden")) {
        surprise.classList.remove("hidden");
        for (let index = 0; index < 18; index += 1) {
            window.setTimeout(createHeart, index * 90);
        }
    }
}

envelopeButton.addEventListener("click", () => {
    letterIsOpen = !letterIsOpen;
    loveLetter.hidden = !letterIsOpen;
    envelopeButton.setAttribute("aria-expanded", String(letterIsOpen));
    envelopeButton.querySelector("[data-i18n]").textContent = letterIsOpen
        ? translations[currentLanguage].closeLetter
        : translations[currentLanguage].openLetter;
    updateSurpriseAvailability();
});

document.querySelectorAll(".memory-frame").forEach((frame) => {
    frame.addEventListener("click", () => {
        const photo = frame.querySelector("img");
        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;
        lightbox.hidden = false;
        closeLightbox.focus();
    });
});

function closePhotoViewer() {
    lightbox.hidden = true;
    lightboxImage.src = "";
}

closeLightbox.addEventListener("click", closePhotoViewer);
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closePhotoViewer();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closePhotoViewer();
});

function createHeart() {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "♥";
    heart.setAttribute("aria-hidden", "true");
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${15 + Math.random() * 20}px`;
    document.getElementById("backgroundHearts").appendChild(heart);
    window.setTimeout(() => heart.remove(), 8000);
}

window.setInterval(createHeart, 1600);
changeLanguage("en");
