let landing = document.querySelector(".landing");
let setting = document.querySelector(".setting .icon");
let colors = document.querySelectorAll(".colors ul li");
let randomBackgroundBtns = document.querySelectorAll(".options span");
let dataProgress = document.querySelectorAll(".skill-progress span");
let section = document.querySelector(".skills");
let bulletsContainer = document.querySelector(".bullets");
let testingOptions = document.querySelectorAll(".testing-options span");
let reset = document.querySelector(".reset");

let bgImages = ["01.jpg", "02.jpg", "03.jpg", "04.jpg"];
let bgInterval;

// get color from lacal storage
if (window.localStorage.getItem("color")) {
  document.documentElement.style.setProperty(
    "--main-color",
    window.localStorage.getItem("color")
  );

  colors.forEach((color) => {
    if (color.dataset.color === window.localStorage.getItem("color")) {
      color.classList.add("active");
    }
  });
}
// get random background from localStorage
if (window.localStorage.getItem("random")) {
  randomBackgroundBtns.forEach((btn) => btn.classList.remove("active"));

  if (window.localStorage.getItem("random") === "YES") {
    randomBackgroundBtns.forEach((btn) => {
      if (btn.innerHTML.trim() === "YES") {
        btn.classList.add("active");
      }
    });

    bgInterval = setInterval(() => {
      let randomIndex = Math.floor(Math.random() * bgImages.length);
      landing.style.backgroundImage = `url(../imgs/${bgImages[randomIndex]})`;
    }, 10000);
  } else {
    randomBackgroundBtns.forEach((btn) => {
      if (btn.innerHTML.trim() === "NO") {
        btn.classList.add("active");
      }
    });

    clearInterval(bgInterval);
  }
}

// get testing option from local
if (window.localStorage.getItem("testing-option")) {
  testingOptions.forEach((option) => option.classList.remove("active"));
  let savedOption = window.localStorage.getItem("testing-option");

  testingOptions.forEach((option) => {
    if (option.innerHTML === savedOption) {
      option.classList.add("active");
    }
  });

  if (savedOption === "NO") {
    bulletsContainer.classList.add("no");
  } else if (savedOption === "YES") {
    bulletsContainer.classList.remove("no");
  }
}

// handle random backGround
randomBackgroundBtns.forEach((btn) => {
  btn.onclick = function () {
    randomBackgroundBtns.forEach((btn) => btn.classList.remove("active"));
    btn.classList.add("active");
    if (btn.innerHTML.trim() === "YES") {
      bgInterval = setInterval(() => {
        let randomIndex = Math.floor(Math.random() * bgImages.length);
        landing.style.backgroundImage = `url(../imgs/${bgImages[randomIndex]})`;
      }, 10000);
    } else {
      clearInterval(bgInterval);
    }
    window.localStorage.setItem("random", btn.innerHTML);
  };
});

// handle testing option

testingOptions.forEach((option) => {
  option.onclick = function () {
    testingOptions.forEach((o) => o.classList.remove("active"));
    option.classList.add("active");
    if (option.innerHTML === "NO") {
      bulletsContainer.classList.add("no");
    } else if (option.innerHTML === "YES") {
      bulletsContainer.classList.remove("no");
    }
    window.localStorage.setItem("testing-option", option.innerHTML);
  };
});
// handle opening setting
setting.onclick = function () {
  this.parentElement.classList.toggle("open");
  document.querySelector(".icon i").classList.toggle("fa-spin");
};

// changing main color
colors.forEach((color) => {
  color.onclick = function () {
    colors.forEach((c) => c.classList.remove("active"));
    document.documentElement.style.setProperty(
      "--main-color",
      this.dataset.color
    );
    window.localStorage.setItem("color", this.dataset.color);
    this.classList.add("active");
  };
});

// handle data-goal
window.onscroll = function () {
  if (
    window.scrollY >=
    section.offsetTop + section.offsetHeight - window.innerHeight
  )
    dataProgress.forEach((span) => {
      span.style.width = span.dataset.progress;
    });
};

// popup fot image
let images = document.querySelectorAll(".images-box img");
images.forEach((image) => {
  image.onclick = function () {
    let popupOverlay = document.createElement("div");
    popupOverlay.className = "popup-overlay";
    document.body.appendChild(popupOverlay);

    let popupImage = document.createElement("div");
    popupImage.className = "popup-image";

    if (image.alt !== null) {
      let imgHeading = document.createElement("h3");
      let imgText = document.createTextNode(image.alt);
      imgHeading.appendChild(imgText);
      popupImage.appendChild(imgHeading);
    }

    let img = document.createElement("img");
    img.src = image.src;
    popupImage.appendChild(img);
    document.body.appendChild(popupImage);

    popupOverlay.onclick = function () {
      popupImage.remove();
      popupOverlay.remove();
    };
    // create close span
    let span = document.createElement("span");
    span.appendChild(document.createTextNode("X"));
    span.classList.add("close");
    popupImage.appendChild(span);
    span.onclick = function () {
      popupImage.remove();
      popupOverlay.remove();
    };
  };
});

// handle bullets
let bullets = document.querySelectorAll(".bullets .bullet");

bullets.forEach((bullet) => {
  bullet.onclick = function (e) {
    document.querySelector(e.target.dataset.section).scrollIntoView({
      behavior: "smooth",
    });
  };
});

// handle reset button
reset.onclick = function () {
  window.localStorage.clear();
  window.location.reload();
};

let menuIcon = document.querySelector(".landing nav i");
let navList = document.querySelector(".landing nav ul");

menuIcon.onclick = function () {
  navList.classList.toggle("open");
};

