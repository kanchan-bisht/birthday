/*
   JAYA BIRTHDAY WEBSITE
   Complete single-page site logic

   Features:
   - Password unlock
   - Automatic birthday music after unlock
   - Video player with music pause/resume
   - Photo gallery + lightbox
   - Countdown
   - Cake + candles
   - Confetti + fireworks
   - Non-repeating wishes
   - Message cards
   - Letter typewriter
   - Floating hearts and balloons
   - Easter eggs
   - Mini game
*/

/* =========================================================
   CONFIGURATION
========================================================= */

const birthdayData = {
  name: "Jaya",
  dateOfBirth: "2005-08-17",

  birthdayMonth: 7,
  birthdayDay: 17,

  password: "JAYA2005",

  yourName: "Kanchu",

  photos: [
    "jaya1.jpg",
    "jaya2.jpg",
    "jaya3.jpg",
    "jaya4.jpg",
    "jaya5.jpg",
    "jaya6.jpg"
  ],

  videos: [
    {
      src: "VID-20260816-WA0006.mp4",
      title: "VID-20260816-WA0006",
      desc: ""
    },
    {
      src: "VID-20260816-WA0008.mp4",
      title: "VID-20260816-WA0008",
      desc: ""
    },
    {
      src: "VID-20260816-WA0007.mp4",
      title: "VID-20260816-WA0007",
      desc: ""
    }
  ],

  music: "nastelbom-happy-birthday-471481 (1).mp3"
};


/* =========================================================
   GLOBAL MUSIC STATE
========================================================= */

let backgroundMusicPlaying = false;
let musicWasPlayingBeforeVideo = false;


/* =========================================================
   UTILITIES
========================================================= */

function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return Array.from(document.querySelectorAll(selector));
}


function calcAge(dob) {
  const birth = new Date(dob);
  const today = new Date();

  let age =
    today.getFullYear() -
    birth.getFullYear();

  const monthDifference =
    today.getMonth() -
    birth.getMonth();

  if (
    monthDifference < 0 ||
    (
      monthDifference === 0 &&
      today.getDate() < birth.getDate()
    )
  ) {
    age--;
  }

  return age;
}


function nextBirthdayDate(dob) {

  const now = new Date();
  const birth = new Date(dob);

  let year = now.getFullYear();

  const birthdayThisYear = new Date(
    year,
    birth.getMonth(),
    birth.getDate(),
    0,
    0,
    0,
    0
  );

  if (now >= birthdayThisYear) {
    year++;
  }

  return new Date(
    year,
    birth.getMonth(),
    birth.getDate(),
    0,
    0,
    0,
    0
  );
}


/* =========================================================
   PAGE INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  setupMusic();

  buildFloatingBackground();

  initLockScreen();

  initCountdown();

  initGallery();

  initLightbox();

  initVideos();

  initMessageCards();

  initWishGenerator();

  initTimeline();

  initLetter();

  initCakeSection();

  initMiniGame();

  initFloatingInteractions();

  initEasterEggs();

});


/* =========================================================
   MUSIC PLAYER
========================================================= */

function setupMusic() {

  const audio = $("#bg-music");
  const toggle = $("#music-toggle");
  const volume = $("#music-volume");

  if (!audio) return;

  audio.src = birthdayData.music;

  if (volume) {
    audio.volume = parseFloat(volume.value);
  }


  if (toggle) {

    toggle.addEventListener("click", () => {

      if (audio.paused) {

        audio.play()
          .then(() => {

            backgroundMusicPlaying = true;

            toggle.textContent =
              "Pause Jaya's Birthday Song ⏸";

          })
          .catch(error => {

            console.log(
              "Music playback failed:",
              error
            );

          });

      } else {

        audio.pause();

        backgroundMusicPlaying = false;

        toggle.textContent =
          "Play Jaya's Birthday Song 🎵";

      }

    });

  }


  if (volume) {

    volume.addEventListener("input", () => {

      audio.volume = volume.valueAsNumber;

    });

  }


  audio.addEventListener("play", () => {

    backgroundMusicPlaying = true;

    if (toggle) {
      toggle.textContent =
        "Pause Jaya's Birthday Song ⏸";
    }

  });


  audio.addEventListener("pause", () => {

    backgroundMusicPlaying = false;

    if (toggle) {
      toggle.textContent =
        "Play Jaya's Birthday Song 🎵";
    }

  });

}


/* =========================================================
   LOCK SCREEN
========================================================= */

function initLockScreen() {

  const lock = $("#lock-screen");
  const input = $("#password-input");
  const btn = $("#unlock-btn");
  const skip = $("#skip-lock");
  const feedback = $("#lock-feedback");


  if (!lock || !input || !btn) return;


  function startBirthdayMusic() {

    const audio = $("#bg-music");
    const toggle = $("#music-toggle");

    if (!audio) return;


    audio.play()
      .then(() => {

        backgroundMusicPlaying = true;

        if (toggle) {
          toggle.textContent =
            "Pause Jaya's Birthday Song ⏸";
        }

      })
      .catch(error => {

        console.log(
          "Music could not start:",
          error
        );

      });

  }


  function revealSite() {

    lock.style.transition =
      "opacity 520ms ease, transform 600ms cubic-bezier(.2,.9,.2,1)";

    lock.style.opacity = "0";

    lock.style.transform =
      "translateY(-30px)";


    setTimeout(() => {

      lock.remove();

    }, 620);

  }


  function unlock() {

    const value =
      input.value.trim();


    if (value === birthdayData.password) {

      feedback.textContent =
        "Welcome Jaya! Unlocking... 🎉";


      /*
         Start music immediately after
         the user presses the password button.
      */

      startBirthdayMusic();


      celebrateShort(() => {

        revealSite();

      });


    } else {

      feedback.textContent =
        "Nice try 😂 Try again!";

      input.value = "";

      input.focus();

    }

  }


  btn.addEventListener(
    "click",
    unlock
  );


  input.addEventListener(
    "keydown",
    event => {

      if (event.key === "Enter") {
        unlock();
      }

    }
  );


  if (skip) {

    skip.addEventListener(
      "click",
      () => {

        feedback.textContent =
          "Entering as Guest...";

        startBirthdayMusic();

        setTimeout(
          revealSite,
          300
        );

      }
    );

  }

}


/* =========================================================
   FLOATING BACKGROUND
========================================================= */

function buildFloatingBackground() {

  const container =
    $("#floating-elements");

  if (!container) return;


  const colors = [
    "#ff8ec3",
    "#ffd1f2",
    "#b58cff",
    "#ffb3d7",
    "#ffd7f0",
    "#bde0ff"
  ];


  for (let i = 0; i < 18; i++) {

    const element =
      document.createElement("div");

    const isBalloon =
      Math.random() > 0.4;

    const size =
      Math.floor(
        28 + Math.random() * 80
      );


    element.className =
      "float-el";

    element.style.position =
      "absolute";

    element.style.left =
      Math.random() * 100 + "%";

    element.style.top =
      80 + Math.random() * 40 + "%";

    element.style.pointerEvents =
      "auto";

    element.style.opacity =
      0.08 + Math.random() * 0.22;

    element.style.transform =
      `translateY(0) scale(${0.6 + Math.random() * 1.2})`;

    element.style.zIndex = "1";


    if (isBalloon) {

      element.innerHTML = `
        <svgc:
          width="${size}"
          height="${size * 1.3}"
          viewBox="0 0 100 130"
          xmlns="http://www.w3.org/2000/svg"
        >

          <defs>

            <linearGradient
              id="g${i}"
              x1="0"
              x2="1"
            >

              <stop
                offset="0"
                stop-color="${colors[i % colors.length]}"
              />

              <stop
                offset="1"
                stop-color="#fff"
                stop-opacity="0.2"
              />

            </linearGradient>

          </defs>

          <ellipse
            cx="50"
            cy="45"
            rx="40"
            ry="45"
            fill="url(#g${i})"
          />

          <path
            d="M45 85 C50 100, 50 100, 55 85"
            fill="${colors[i % colors.length]}"
          />

        </svg>
      `;


      element.classList.add("balloon");


      element.addEventListener(
        "click",
        () => popBalloon(element)
      );


    } else {

      const hearts = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "💜"
      ];


      element.innerHTML = `
        <div
          class="heart-emoji"
          style="font-size:${Math.max(18, size / 1.5)}px"
        >
          ${hearts[Math.floor(Math.random() * hearts.length)]}
        </div>
      `;


      element.classList.add("heart");


      element.addEventListener(
        "click",
        () => showRandomWish(element)
      );

    }


    container.appendChild(element);


    animateFloat(
      element,
      6000 + Math.random() * 12000,
      -120 - Math.random() * 220
    );

  }


  const soft =
    $("#soft-particles");

  if (!soft) return;


  for (let i = 0; i < 40; i++) {

    const particle =
      document.createElement("div");

    particle.style.position =
      "absolute";

    particle.style.left =
      Math.random() * 100 + "%";

    particle.style.top =
      Math.random() * 100 + "%";

    particle.style.width =
      particle.style.height =
      2 + Math.random() * 10 + "px";

    particle.style.borderRadius =
      "50%";

    particle.style.background =
      `rgba(255,255,255,${0.03 + Math.random() * 0.06})`;

    particle.style.filter =
      "blur(6px)";

    soft.appendChild(particle);

  }

}


/* =========================================================
   FLOATING ANIMATION
========================================================= */

function animateFloat(
  element,
  duration,
  endOffsetY
) {

  const start =
    performance.now();

  const startY =
    parseFloat(element.style.top);

  const distance =
    endOffsetY - startY;


  function loop() {

    const time =
      (performance.now() - start) /
      duration;

    const y =
      startY + distance * time;

    element.style.top =
      y + "%";


    if (time < 1) {

      requestAnimationFrame(loop);

    } else {

      element.style.top =
        90 + Math.random() * 30 + "%";

      element.style.left =
        Math.random() * 100 + "%";


      setTimeout(
        () => animateFloat(
          element,
          duration,
          -100 - Math.random() * 240
        ),
        200 + Math.random() * 1000
      );

    }

  }


  requestAnimationFrame(loop);

}


/* =========================================================
   BALLOON POP
========================================================= */

function popBalloon(element) {

  if (element.dataset.popped) return;

  element.dataset.popped = "1";


  const rect =
    element.getBoundingClientRect();


  confettiBurstAt(
    rect.left + 20,
    rect.top + 50
  );


  const wish =
    document.createElement("div");

  wish.className =
    "tiny-wish";

  wish.textContent =
    "Jaya deserves all the happiness in the world. ❤️";


  wish.style.position =
    "fixed";

  wish.style.left =
    rect.left + "px";

  wish.style.top =
    rect.top + "px";

  wish.style.background =
    "rgba(255,255,255,0.95)";

  wish.style.color =
    "#222";

  wish.style.padding =
    "8px 12px";

  wish.style.borderRadius =
    "10px";

  wish.style.zIndex =
    "300";


  document.body.appendChild(wish);


  setTimeout(() => {

    wish.style.transform =
      "translateY(-30px)";

    wish.style.opacity =
      "0";

  }, 10);


  setTimeout(
    () => wish.remove(),
    1400
  );


  element.style.transition =
    "transform .6s ease, opacity .4s ease";

  element.style.transform =
    "scale(.1)";

  element.style.opacity =
    "0";


  setTimeout(
    () => element.remove(),
    700
  );

}


/* =========================================================
   COUNTDOWN
========================================================= */
/* ========== COUNTDOWN ========== */
let countdownInterval = null;

function initCountdown(){
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown(){

  const cdDays = $('#cd-days');
  const cdHours = $('#cd-hours');
  const cdMins = $('#cd-mins');
  const cdSecs = $('#cd-secs');
  const birthdayMessage = $('#birthday-message');

  const now = new Date();

  const birthdayThisYear = new Date(
    now.getFullYear(),
    7,
    17,
    0, 0, 0, 0
  );

  // 🎉 BIRTHDAY DAY
  if(
    now.getMonth() === 7 &&
    now.getDate() === 17
  ){

    cdDays.textContent = "00";
    cdHours.textContent = "00";
    cdMins.textContent = "00";
    cdSecs.textContent = "00";

    birthdayMessage.textContent =
      "🎉 TODAY IS JAYA'S BIRTHDAY! 🎂❤️ HAPPY BIRTHDAY JAYA! 🎊";

    if(!window.birthdayCelebrated){
      window.birthdayCelebrated = true;
      celebrateComplete();
    }

    return;
  }

  // Countdown to next birthday
  let nextBirthday;

  if(now < birthdayThisYear){
    nextBirthday = birthdayThisYear;
  }else{
    nextBirthday = new Date(
      now.getFullYear() + 1,
      7,
      17,
      0, 0, 0, 0
    );
  }

  let delta = Math.max(0, nextBirthday - now);

  const days = Math.floor(delta / (1000 * 60 * 60 * 24));
  delta -= days * (1000 * 60 * 60 * 24);

  const hours = Math.floor(delta / (1000 * 60 * 60));
  delta -= hours * (1000 * 60 * 60);

  const mins = Math.floor(delta / (1000 * 60));
  delta -= mins * (1000 * 60);

  const secs = Math.floor(delta / 1000);

  cdDays.textContent = String(days).padStart(2,'0');
  cdHours.textContent = String(hours).padStart(2,'0');
  cdMins.textContent = String(mins).padStart(2,'0');
  cdSecs.textContent = String(secs).padStart(2,'0');

  birthdayMessage.textContent = "";
}




/* =========================================================
   CELEBRATIONS
========================================================= */

function celebrateShort(callback) {

  createConfetti(120);

  fireworkPulse();


  setTimeout(
    () => {
      if (callback) callback();
    },
    900
  );

}


function celebrateComplete() {

  createConfetti(300);

  startFireworksBurst();


  const sparkles =
    $("#cake-sparkles");

  if (sparkles) {
    sparkles.style.opacity = "1";
  }

}


/* =========================================================
   CONFETTI
========================================================= */

function createConfetti(
  count = 120
) {

  const wrapper =
    document.createElement("div");


  wrapper.style.position =
    "fixed";

  wrapper.style.left = "0";

  wrapper.style.top = "0";

  wrapper.style.width = "100%";

  wrapper.style.height = "100%";

  wrapper.style.pointerEvents =
    "none";

  wrapper.style.zIndex =
    "250";


  document.body.appendChild(
    wrapper
  );


  const colors = [
    "#ff8ec3",
    "#ffd1f2",
    "#b58cff",
    "#ffd66b",
    "#bde0ff",
    "#ffb3d7"
  ];


  for (let i = 0; i < count; i++) {

    const element =
      document.createElement("div");


    element.style.position =
      "absolute";

    element.style.left =
      Math.random() * 100 + "%";

    element.style.top =
      -10 + Math.random() * 10 + "%";

    element.style.width =
      Math.ceil(6 + Math.random() * 10) + "px";

    element.style.height =
      Math.ceil(8 + Math.random() * 14) + "px";

    element.style.background =
      colors[
        Math.floor(
          Math.random() * colors.length
        )
      ];

    element.style.opacity =
      "0.95";

    element.style.transform =
      `rotate(${Math.random() * 360}deg)`;

    element.style.borderRadius =
      "2px";


    element.style.transition =
      "transform 3s cubic-bezier(.2,.8,.2,1), top 3s linear, left 3s linear, opacity 1.2s ease";


    wrapper.appendChild(
      element
    );


    setTimeout(() => {

      element.style.top =
        70 + Math.random() * 30 + "%";

      element.style.left =
        Math.random() * 100 + "%";

      element.style.transform =
        `translateY(120vh) rotate(${Math.random() * 60}deg)`;

    }, 20 + i * 2);


    setTimeout(
      () => element.remove(),
      4200
    );

  }


  setTimeout(
    () => wrapper.remove(),
    4800
  );

}


/* =========================================================
   CONFETTI BURST
========================================================= */

function confettiBurstAt(
  x,
  y
) {

  const count = 24;


  for (let i = 0; i < count; i++) {

    const element =
      document.createElement("div");


    element.style.position =
      "fixed";

    element.style.left =
      x + (Math.random() * 40 - 20) + "px";

    element.style.top =
      y + "px";

    element.style.width =
      "8px";

    element.style.height =
      "10px";

    element.style.background =
      [
        "#ff8ec3",
        "#ffd1f2",
        "#b58cff",
        "#ffd66b"
      ][
        Math.floor(
          Math.random() * 4
        )
      ];

    element.style.borderRadius =
      "2px";

    element.style.zIndex =
      "999";

    element.style.pointerEvents =
      "none";


    document.body.appendChild(
      element
    );


    const dx =
      Math.random() * 200 - 100;

    const dy =
      -(Math.random() * 200 + 60);


    element.animate(
      [
        {
          transform:
            "translate(0,0) rotate(0)",
          opacity: 1
        },
        {
          transform:
            `translate(${dx}px, ${dy}px) rotate(${Math.random() * 360}deg)`,
          opacity: 0
        }
      ],
      {
        duration:
          900 + Math.random() * 300,

        easing:
          "cubic-bezier(.2,.8,.2,1)"
      }
    );


    setTimeout(
      () => element.remove(),
      1200
    );

  }

}


/* =========================================================
   GALLERY
========================================================= */

let galleryItems = [];


function initGallery() {

  const gallery =
    $("#gallery");

  if (!gallery) return;


  galleryItems =
    birthdayData.photos.map(
      (photo, index) => ({
        src: photo,
        caption: `Photo ${index + 1}`
      })
    );


  galleryItems.forEach(
    (item, index) => {

      const image =
        document.createElement("img");


      image.src =
        item.src;

      image.loading =
        "lazy";

      image.alt =
        item.caption;


      image.addEventListener(
        "click",
        () => openLightbox(index)
      );


      gallery.appendChild(
        image
      );

    }
  );

}


/* =========================================================
   LIGHTBOX
========================================================= */

function initLightbox() {

  const lightbox =
    $("#lightbox");

  const media =
    $("#lb-media");

  const close =
    $("#lb-close");

  const previous =
    $("#lb-prev");

  const next =
    $("#lb-next");


  if (
    !lightbox ||
    !media ||
    !close
  ) {
    return;
  }


  let index = 0;


  function closeLightbox() {

    const video =
      media.querySelector("video");


    if (video) {

      video.pause();

      video.currentTime = 0;

    }


    media.innerHTML = "";

    lightbox.classList.add(
      "hidden"
    );


    /*
       Resume background music
       only if it was playing
       before the video opened.
    */

    const audio =
      $("#bg-music");


    if (
      audio &&
      musicWasPlayingBeforeVideo
    ) {

      audio.play()
        .then(() => {

          backgroundMusicPlaying =
            true;

          const toggle =
            $("#music-toggle");

          if (toggle) {

            toggle.textContent =
              "Pause Jaya's Birthday Song ⏸";

          }

        })
        .catch(
          error =>
            console.log(
              "Music resume failed:",
              error
            )
        );

    }


    musicWasPlayingBeforeVideo =
      false;

  }


  close.addEventListener(
    "click",
    closeLightbox
  );


  if (previous) {

    previous.addEventListener(
      "click",
      () => show(--index)
    );

  }


  if (next) {

    next.addEventListener(
      "click",
      () => show(++index)
    );

  }


  window.addEventListener(
    "keydown",
    event => {

      if (
        lightbox.classList.contains(
          "hidden"
        )
      ) {
        return;
      }


      if (
        event.key === "ArrowLeft"
      ) {

        show(--index);

      }


      if (
        event.key === "ArrowRight"
      ) {

        show(++index);

      }


      if (
        event.key === "Escape"
      ) {

        closeLightbox();

      }

    }
  );


  window.openLightbox =
    function (i) {

      index = i;

      show(index);

      lightbox.classList.remove(
        "hidden"
      );

    };


  function show(i) {

    if (
      i < 0
    ) {
      i =
        galleryItems.length - 1;
    }


    if (
      i >= galleryItems.length
    ) {
      i = 0;
    }


    index = i;


    /*
       Stop currently playing
       lightbox video before
       changing media.
    */

    const oldVideo =
      media.querySelector("video");


    if (oldVideo) {

      oldVideo.pause();

      oldVideo.currentTime = 0;

    }


    media.innerHTML = "";


    const item =
      galleryItems[i];


    if (
      /\.(mp4|webm|ogg)$/i.test(
        item.src
      )
    ) {

      const video =
        document.createElement("video");


      video.src =
        item.src;

      video.controls =
        true;

      video.autoplay =
        true;

      video.playsInline =
        true;


      media.appendChild(
        video
      );


      video.play().catch(
        error =>
          console.log(
            "Video playback failed:",
            error
          )
      );


    } else {

      const image =
        document.createElement("img");


      image.src =
        item.src;


      media.appendChild(
        image
      );

    }

  }

}


/* =========================================================
   VIDEOS
========================================================= */

function initVideos() {

  const list =
    $("#video-list");

  if (!list) return;


  birthdayData.videos.forEach(
    videoData => {

      const card =
        document.createElement("div");

      card.className =
        "video-card";


      card.innerHTML = `
        <div class="poster">

          <button
            class="btn primary"
            data-src="${videoData.src}"
          >
            ▶
          </button>

        </div>

        <h4>
          ${videoData.title}
        </h4>

        <p class="muted small">
          ${videoData.desc}
        </p>
      `;


      list.appendChild(
        card
      );

    }
  );


  list.addEventListener(
    "click",
    event => {

      const button =
        event.target.closest(
          "button[data-src]"
        );


      if (!button) return;


      const src =
        button.dataset.src;


      if (!src) {

        console.log(
          "Video source is empty."
        );

        return;

      }


      /*
         Pause background music
         when video opens.
      */

      const audio =
        $("#bg-music");


      if (audio) {

        musicWasPlayingBeforeVideo =
          !audio.paused;


        if (
          musicWasPlayingBeforeVideo
        ) {

          audio.pause();

        }

      }


      const lightbox =
        $("#lightbox");

      const media =
        $("#lb-media");


      if (
        !lightbox ||
        !media
      ) {
        return;
      }


      lightbox.classList.remove(
        "hidden"
      );


      media.innerHTML = "";


      const video =
        document.createElement(
          "video"
        );


      video.src =
        src;

      video.controls =
        true;

      video.autoplay =
        true;

      video.playsInline =
        true;


      video.style.maxWidth =
        "100%";

      video.style.maxHeight =
        "80vh";

      video.style.borderRadius =
        "8px";


      media.appendChild(
        video
      );


      video.play().catch(
        error =>
          console.log(
            "Video playback failed:",
            error
          )
      );

    }
  );

}


/* =========================================================
   MESSAGE CARDS
========================================================= */

function initMessageCards() {

  const messages = [

    "You deserve every beautiful thing life has waiting for you.",

    "Never forget how special you are.",

    "May this year give you countless reasons to smile.",

    "Keep shining, Jaya. ✨",

    "Here's to another year of unforgettable memories.",

    "You are loved more than words can say.",

    "Dream big, Jaya — the world awaits.",

    "May you find joy in every new day.",

    "Your smile lights up the room.",

    "Always be kind to yourself and others."

  ];


  const cards =
    $("#cards");

  if (!cards) return;


  messages.forEach(
    (message, index) => {

      const wrapper =
        document.createElement("div");

      wrapper.className =
        "card";


      wrapper.innerHTML = `

        <div class="card-inner">

          <div class="card frontside glass">

            <div
              style="font-weight:700"
            >
              Open Me 👀
            </div>

            <div class="muted small">
              Card ${index + 1}
            </div>

          </div>


          <div class="card backside glass">

            <div
              style="
                height:100%;
                display:flex;
                flex-direction:column;
                justify-content:center;
                align-items:center;
                padding:10px
              "
            >

              <div
                contenteditable="true"
                class="message-text"
                data-index="${index}"
              >
                ${message}
              </div>

            </div>

          </div>

        </div>

      `;


      wrapper.addEventListener(
        "click",
        () => {

          wrapper.classList.toggle(
            "flipped"
          );

        }
      );


      cards.appendChild(
        wrapper
      );

    }
  );

}


/* =========================================================
   NON-REPEATING WISH GENERATOR
========================================================= */

function initWishGenerator() {

  const wishes = [

    "May this year be kinder, brighter and happier than the last.",

    "May every dream you're working toward get closer.",

    "May you laugh more than you worry.",

    "May this become one of your favorite years yet.",

    "May joy find you every single day.",

    "Wishing you health, love and big adventures.",

    "A year of growth, magic and sparkling moments.",

    "May you always have a reason to smile.",

    "May your heart always be surrounded by people who love you.",

    "May this year bring you beautiful surprises.",

    "May every difficult day turn into a beautiful story.",

    "May you become everything you dream of becoming.",

    "May your life be filled with laughter, love and unforgettable memories.",

    "May happiness find you wherever you go.",

    "May your 21st year be absolutely magical. 🎂✨"

  ];


  const button =
    $("#wish-btn");

  const box =
    $("#wish-text");


  if (
    !button ||
    !box
  ) {
    return;
  }


  /*
     This array contains the wishes
     that have already been displayed.
  */

  let remainingWishes =
    [...wishes];


  function getNextWish() {

    /*
       If every wish has been used,
       start a completely new round.
    */

    if (
      remainingWishes.length === 0
    ) {

      remainingWishes =
        [...wishes];

    }


    /*
       Pick one wish from the
       remaining wishes.
    */

    const randomIndex =
      Math.floor(
        Math.random() *
        remainingWishes.length
      );


    const selectedWish =
      remainingWishes[
        randomIndex
      ];


    /*
       Remove it so it cannot
       appear again this round.
    */

    remainingWishes.splice(
      randomIndex,
      1
    );


    return selectedWish;

  }


  button.addEventListener(
    "click",
    () => {

      const wish =
        getNextWish();


      box.style.opacity =
        "0";


      setTimeout(
        () => {

          box.textContent =
            wish;

          box.style.opacity =
            "1";

        },
        250
      );

    }
  );

}


/* =========================================================
   TIMELINE
========================================================= */

function initTimeline() {

  const items =
    $all("[data-animate]");


  if (
    items.length === 0
  ) {
    return;
  }


  const observer =
    new IntersectionObserver(
      entries => {

        entries.forEach(
          entry => {

            if (
              entry.isIntersecting
            ) {

              entry.target.style.transform =
                "translateY(0)";

              entry.target.style.opacity =
                "1";


              observer.unobserve(
                entry.target
              );

            }

          }
        );

      },
      {
        threshold: 0.35
      }
    );


  items.forEach(
    item =>
      observer.observe(item)
  );

}


/* =========================================================
   LETTER
========================================================= */

const letterContent = `Dear Jaya,

Today is all about celebrating you.

I hope this new chapter brings you happiness, amazing adventures, genuine friendships and memories that you'll remember forever.

Never stop being the person you are.

Keep smiling, keep dreaming and keep making the world a little brighter.

Happiest BIRTHDAY
Here's to another amazing year.

With love,
${birthdayData.yourName}`;


function initLetter() {

  const element =
    $("#letter-text");

  const replay =
    $("#replay-letter");


  if (
    !element ||
    !replay
  ) {
    return;
  }


  function typeIt() {

    element.textContent =
      "";


    let index = 0;


    const interval =
      setInterval(
        () => {

          element.textContent +=
            letterContent[index++] || "";


          if (
            index >=
            letterContent.length
          ) {

            clearInterval(
              interval
            );

          }

        },
        24
      );

  }


  typeIt();


  replay.addEventListener(
    "click",
    typeIt
  );

}


/* =========================================================
   CAKE SECTION
========================================================= */

let cakeTimer = null;
let cakeBlown = false;


function initCakeSection() {

  const cakeSection =
    $("#cake");

  const timerElement =
    $("#cake-timer");

  const candles =
    $("#candles");

  const cakeElement =
    $(".cake");


  if (
    !cakeSection ||
    !timerElement ||
    !candles ||
    !cakeElement
  ) {
    return;
  }


  const flameElements =
    Array.from(
      candles.querySelectorAll(
        ".flame"
      )
    );


  const observer =
    new IntersectionObserver(
      entries => {

        entries.forEach(
          entry => {

            if (
              entry.isIntersecting &&
              !cakeBlown
            ) {

              startCakeCountdown();

            } else {

              if (
                !entry.isIntersecting &&
                cakeTimer
              ) {

                clearInterval(
                  cakeTimer
                );

                cakeTimer =
                  null;

                timerElement.textContent =
                  "3";


                flameElements.forEach(
                  flame =>
                    flame.style.opacity =
                      "1"
                );

              }

            }

          }
        );

      },
      {
        threshold: 0.6
      }
    );


  observer.observe(
    cakeSection
  );


  function startCakeCountdown() {

    if (
      cakeTimer ||
      cakeBlown
    ) {
      return;
    }


    let count = 3;


    timerElement.textContent =
      String(count);


    cakeTimer =
      setInterval(
        () => {

          count--;

          timerElement.textContent =
            String(count);


          cakeElement.style.transform =
            "translateY(-6px) rotate(-1deg)";


          setTimeout(
            () => {
              cakeElement.style.transform =
                "";
            },
            220
          );


          if (
            count <= 0
          ) {

            clearInterval(
              cakeTimer
            );

            cakeTimer =
              null;

            blowOutCandles();

          }

        },
        1000
      );

  }


  function blowOutCandles() {

    if (cakeBlown) return;

    cakeBlown =
      true;


    flameElements.forEach(
      (flame, index) => {

        flame.style.transition =
          "transform 400ms ease, opacity 600ms ease";

        flame.style.transform =
          "scaleY(0.4) translateY(6px)";

        flame.style.opacity =
          "0.4";


        setTimeout(
          () => {
            flame.style.opacity =
              "0";
          },
          420 + index * 30
        );

      }
    );


    createSmokeOverCandles();


    cakeElement.style.transition =
      "transform 600ms cubic-bezier(.2,.8,.2,1)";

    cakeElement.style.transform =
      "translateY(-6px) rotate(-1deg)";


    setTimeout(
      () => {
        cakeElement.style.transform =
          "translateY(6px) rotate(1.2deg)";
      },
      120
    );


    setTimeout(
      () => {
        cakeElement.style.transform =
          "";
      },
      420
    );


    setTimeout(
      () => {

        createConfetti(220);

        startFireworksBurst();

        createFloatingHeartsAround(
          cakeElement
        );

      },
      500
    );


    setTimeout(
      () => {

        const wishMade =
          $("#wish-made");


        if (wishMade) {

          wishMade.classList.remove(
            "hidden"
          );

        }


        timerElement.textContent =
          "";


        if (wishMade) {

          wishMade.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });

        }

      },
      900
    );

  }

}


/* =========================================================
   SMOKE
========================================================= */

function createSmokeOverCandles() {

  const candles =
    $("#candles");

  if (!candles) return;


  const rect =
    candles.getBoundingClientRect();


  const x =
    rect.left +
    rect.width / 2;

  const y =
    rect.top;


  for (let i = 0; i < 6; i++) {

    const smoke =
      document.createElement("div");

    smoke.className =
      "smoke";


    smoke.style.left =
      x +
      (Math.random() * 140 - 70) +
      "px";

    smoke.style.top =
      y +
      Math.random() * 10 +
      "px";

    smoke.style.opacity =
      "0.8";


    document.body.appendChild(
      smoke
    );


    smoke.animate(
      [
        {
          transform:
            "translateY(0) scale(0.6)",
          opacity: 0.7
        },
        {
          transform:
            "translateY(-120px) scale(1.6)",
          opacity: 0
        }
      ],
      {
        duration:
          1100 + i * 200,

        easing:
          "cubic-bezier(.2,.8,.2,1)"
      }
    );


    setTimeout(
      () => smoke.remove(),
      1500 + i * 250
    );

  }

}


/* =========================================================
   FLOATING HEARTS AROUND CAKE
========================================================= */

function createFloatingHeartsAround(
  element
) {

  if (!element) return;


  const hearts = [
    "❤️",
    "💗",
    "💕",
    "💖",
    "💜"
  ];


  const rect =
    element.getBoundingClientRect();


  for (let i = 0; i < 12; i++) {

    const heart =
      document.createElement("div");


    heart.textContent =
      hearts[
        Math.floor(
          Math.random() *
          hearts.length
        )
      ];


    heart.style.position =
      "fixed";


    heart.style.left =
      rect.left +
      rect.width / 2 +
      (Math.random() * 200 - 100) +
      "px";


    heart.style.top =
      rect.top +
      rect.height / 2 +
      (Math.random() * 80 - 40) +
      "px";


    heart.style.fontSize =
      14 + Math.random() * 30 + "px";


    heart.style.opacity =
      "0.95";


    heart.style.zIndex =
      "300";


    document.body.appendChild(
      heart
    );


    heart.animate(
      [
        {
          transform:
            "translateY(0) scale(0.8)",
          opacity: 1
        },
        {
          transform:
            "translateY(-180px) scale(1.2)",
          opacity: 0
        }
      ],
      {
        duration:
          1600 + Math.random() * 600,

        easing:
          "cubic-bezier(.2,.8,.2,1)"
      }
    );


    setTimeout(
      () => heart.remove(),
      2200
    );

  }

}


/* =========================================================
   FIREWORKS
========================================================= */

let fireworksRunning = false;


function startFireworksBurst() {

  if (fireworksRunning) {
    return;
  }


  fireworksRunning =
    true;


  const canvas =
    document.createElement(
      "canvas"
    );


  canvas.id =
    "fireworks-effect";


  canvas.style.position =
    "fixed";

  canvas.style.left =
    "0";

  canvas.style.top =
    "0";

  canvas.style.width =
    "100%";

  canvas.style.height =
    "100%";

  canvas.style.zIndex =
    "120";

  canvas.style.pointerEvents =
    "none";


  canvas.width =
    window.innerWidth;

  canvas.height =
    window.innerHeight;


  document.body.appendChild(
    canvas
  );


  const ctx =
    canvas.getContext("2d");


  let particles = [];


  function spawn() {

    const centerX =
      Math.random() *
      window.innerWidth;

    const centerY =
      Math.random() *
      window.innerHeight *
      0.6;


    const color =
      `hsl(${Math.random() * 360}, 80%, 65%)`;


    for (let i = 0; i < 60; i++) {

      particles.push({

        x: centerX,

        y: centerY,

        vx:
          (Math.random() - 0.5) * 8,

        vy:
          (Math.random() - 0.5) * 8 -
          Math.random() * 2,

        life:
          40 + Math.random() * 60,

        color: color,

        size:
          2 + Math.random() * 3

      });

    }

  }


  let frames = 0;


  const animation =
    setInterval(
      () => {

        frames++;


        ctx.clearRect(
          0,
          0,
          canvas.width,
          canvas.height
        );


        if (
          Math.random() < 0.15
        ) {

          spawn();

        }


        particles.forEach(
          particle => {

            particle.x +=
              particle.vx;

            particle.y +=
              particle.vy;

            particle.vy +=
              0.08;

            particle.life--;


            ctx.globalCompositeOperation =
              "lighter";

            ctx.fillStyle =
              particle.color;


            ctx.beginPath();


            ctx.arc(
              particle.x,
              particle.y,
              particle.size *
                Math.max(
                  0,
                  particle.life / 60
                ),
              0,
              Math.PI * 2
            );


            ctx.fill();

          }
        );


        particles =
          particles.filter(
            particle =>
              particle.life > 0
          );


        if (frames > 340) {

          clearInterval(
            animation
          );


          canvas.remove();


          fireworksRunning =
            false;

        }

      },
      30
    );

}


/* =========================================================
   FIREWORK PULSE
========================================================= */

function fireworkPulse() {

  createConfetti(60);

  startFireworksBurst();

}


/* =========================================================
   FLOATING INTERACTIONS
========================================================= */

function initFloatingInteractions() {
  // Floating interactions are already
  // created in buildFloatingBackground().
}


/* =========================================================
   NON-REPEATING FLOATING WISHES
========================================================= */

function showRandomWish(element) {

  const wishes = [

    "May this year be your brightest yet.",

    "Wishing you endless smiles, Jaya.",

    "You are capable of magic.",

    "You deserve all the happiness in the world.",

    "May every dream of yours come true.",

    "Keep shining because you are special.",

    "May your 21st year be unforgettable.",

    "More laughter, more memories, more happiness.",

    "You make ordinary moments beautiful.",

    "May life always give you reasons to smile."

  ];


  /*
     Store used wishes globally
     so they don't repeat immediately.
  */

  if (
    !window.usedFloatingWishes
  ) {

    window.usedFloatingWishes =
      [];

  }


  if (
    window.usedFloatingWishes.length >=
    wishes.length
  ) {

    window.usedFloatingWishes =
      [];

  }


  const available =
    wishes.filter(
      wish =>
        !window.usedFloatingWishes.includes(
          wish
        )
    );


  const selected =
    available[
      Math.floor(
        Math.random() *
        available.length
      )
    ];


  window.usedFloatingWishes.push(
    selected
  );


  const popup =
    document.createElement("div");


  popup.className =
    "tiny-wish";


  popup.style.position =
    "fixed";


  const rect =
    element.getBoundingClientRect();


  popup.style.left =
    rect.left + "px";


  popup.style.top =
    rect.top + "px";


  popup.style.background =
    "rgba(255,255,255,0.95)";


  popup.style.color =
    "#222";


  popup.style.padding =
    "8px 12px";


  popup.style.borderRadius =
    "10px";


  popup.style.zIndex =
    "999";


  popup.textContent =
    selected;


  document.body.appendChild(
    popup
  );


  setTimeout(
    () => {

      popup.style.transform =
        "translateY(-28px)";

      popup.style.opacity =
        "0";

    },
    20
  );


  setTimeout(
    () => popup.remove(),
    1500
  );

}


/* =========================================================
   EASTER EGGS
========================================================= */

function initEasterEggs() {

  const logo =
    $("#logo");


  if (logo) {

    let clicks = 0;


    logo.addEventListener(
      "click",
      () => {

        clicks++;


        if (clicks >= 7) {

          const message =
            document.createElement(
              "div"
            );


          message.className =
            "tiny-wish";


          message.textContent =
            "You found an Easter egg! 🐣";


          message.style.position =
            "fixed";


          message.style.left =
            logo.getBoundingClientRect().left +
            10 +
            "px";


          message.style.top =
            logo.getBoundingClientRect().top +
            30 +
            "px";


          message.style.background =
            "rgba(255,255,255,0.95)";


          message.style.color =
            "#222";


          message.style.padding =
            "6px 10px";


          message.style.borderRadius =
            "8px";


          message.style.zIndex =
            "999";


          document.body.appendChild(
            message
          );


          setTimeout(
            () => message.remove(),
            1600
          );


          clicks = 0;

        }

      }
    );

  }


  const items = [

    {
      icon: "⭐",
      msg: "Shhhh... a secret wish for Jaya."
    },

    {
      icon: "🎁",
      msg: "Surprise! Here's a hug for Jaya."
    },

    {
      icon: "🔔",
      msg: "Ding! You woke the memories."
    },

    {
      icon: "🌟",
      msg: "A sparkle for Jaya's day."
    }

  ];


  items.forEach(
    (item, index) => {

      const element =
        document.createElement(
          "div"
        );


      element.textContent =
        item.icon;


      element.style.position =
        "fixed";


      element.style.left =
        10 + index * 80 + "px";


      element.style.top =
        window.innerHeight -
        80 -
        index * 20 +
        "px";


      element.style.opacity =
        "0.06";


      element.style.fontSize =
        "28px";


      element.style.zIndex =
        "10";


      element.style.cursor =
        "pointer";


      element.addEventListener(
        "click",
        () => {

          const message =
            document.createElement(
              "div"
            );


          message.textContent =
            item.msg;


          message.style.position =
            "fixed";


          message.style.left =
            element.getBoundingClientRect().left +
            "px";


          message.style.top =
            element.getBoundingClientRect().top -
            30 +
            "px";


          message.style.background =
            "rgba(255,255,255,0.95)";


          message.style.color =
            "#222";


          message.style.padding =
            "6px 10px";


          message.style.borderRadius =
            "8px";


          message.style.zIndex =
            "999";


          document.body.appendChild(
            message
          );


          setTimeout(
            () => message.remove(),
            1600
          );

        }
      );


      document.body.appendChild(
        element
      );

    }
  );

}


/* =========================================================
   MINI GAME
========================================================= */

function initMiniGame() {

  const stage =
    $("#game-stage");

  const scoreElement =
    $("#game-score");

  const status =
    $("#game-status");

  const reset =
    $("#game-reset");


  /*
     Your current HTML does not contain
     the mini-game section.

     Therefore we safely stop here
     instead of generating an error.
  */

  if (
    !stage ||
    !scoreElement ||
    !status ||
    !reset
  ) {
    return;
  }


  let score = 0;

  let running = true;


  function spawnHeart() {

    if (!running) return;


    const heart =
      document.createElement(
        "div"
      );


    heart.className =
      "falling-heart";


    const hearts = [
      "❤️",
      "💗",
      "💕",
      "💖",
      "💜"
    ];


    heart.textContent =
      hearts[
        Math.floor(
          Math.random() *
          hearts.length
        )
      ];


    const width =
      stage.getBoundingClientRect()
        .width;


    const x =
      Math.random() *
      (width - 60);


    heart.style.left =
      x + "px";


    heart.style.top =
      "-40px";


    stage.appendChild(
      heart
    );


    const duration =
      4000 +
      Math.random() * 2600;


    const animation =
      heart.animate(
        [
          {
            transform:
              "translateY(0)"
          },
          {
            transform:
              `translateY(${stage.clientHeight + 120}px)`
          }
        ],
        {
          duration,
          easing: "linear"
        }
      );


    animation.onfinish =
      () => {

        if (
          heart.parentNode
        ) {
          heart.remove();
        }

      };


    heart.addEventListener(
      "click",
      () => {

        if (!running) return;


        score++;


        scoreElement.textContent =
          String(score);


        const rect =
          heart.getBoundingClientRect();


        heart.remove();


        confettiBurstAt(
          rect.left,
          rect.top
        );


        if (score >= 10) {

          running = false;


          status.textContent =
            "YOU WON! 🎉 Your prize: another birthday wish for Jaya! ❤️";

        }

      }
    );


    setTimeout(
      spawnHeart,
      600 + Math.random() * 900
    );

  }


  spawnHeart();


  reset.addEventListener(
    "click",
    () => {

      score = 0;

      scoreElement.textContent =
        "0";


      status.textContent =
        "Catch 10 hearts to win!";


      running = true;


      stage
        .querySelectorAll(
          ".falling-heart"
        )
        .forEach(
          heart =>
            heart.remove()
        );


      spawnHeart();

    }
  );

}


/* =========================================================
   END
========================================================= */