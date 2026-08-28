const passwordScreen = document.getElementById("passwordScreen");
const robotScreen = document.getElementById("robotScreen");
const introScreen = document.getElementById("introScreen");
const darkRoom = document.getElementById("darkRoom");
const puzzleScreen = document.getElementById("puzzleScreen");
const photoStripScreen = document.getElementById("photoStripScreen");
const birthdayScreen = document.getElementById("birthdayScreen");

const passwordInput = document.getElementById("passwordInput");
const passwordButton = document.getElementById("passwordButton");
const passwordMessage = document.getElementById("passwordMessage");

const robotCheck = document.getElementById("robotCheck");
const verificationText = document.getElementById("verificationText");
const continueButton = document.getElementById("continueButton");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const wrongAnswer = document.getElementById("wrongAnswer");

const torch = document.getElementById("torch");
const memories = document.querySelectorAll(".memory");
const importantPhotos = document.querySelectorAll(".important");

const memoryCount = document.getElementById("memoryCount");
const roomComplete = document.getElementById("roomComplete");
const memoryContinue = document.getElementById("memoryContinue");

const puzzleGrid = document.getElementById("puzzleGrid");
const puzzlePhotos = document.querySelectorAll(".puzzle-photo");
const checkOrder = document.getElementById("checkOrder");
const puzzleMessage = document.getElementById("puzzleMessage");

const stripContinue = document.getElementById("stripContinue");


/* PASSWORD */

const correctPassword = "zareeba";

passwordButton.addEventListener("click", function () {

  if (passwordInput.value.trim().toLowerCase() === correctPassword) {

    passwordScreen.classList.add("hidden");
    robotScreen.classList.remove("hidden");

  } else {

    passwordMessage.textContent = "Hmm... that's not right.";

  }

});


passwordInput.addEventListener("keydown", function (event) {

  if (event.key === "Enter") {
    passwordButton.click();
  }

});


/* ROBOT CHECK */

robotCheck.addEventListener("change", function () {

  if (robotCheck.checked) {

    verificationText.textContent = "Verifying...";

    setTimeout(function () {

      verificationText.textContent = "Human detected. Unfortunately.";

      continueButton.classList.remove("hidden");

    }, 1000);

  }

});


/* INTRO */

continueButton.addEventListener("click", function () {

  robotScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");

});


noButton.addEventListener("click", function () {

  wrongAnswer.classList.remove("hidden");

});


yesButton.addEventListener("click", function () {

  introScreen.classList.add("hidden");
  darkRoom.classList.remove("hidden");

});


/* DARK ROOM TORCH */

darkRoom.addEventListener("mousemove", function (event) {

  torch.style.left = event.clientX + "px";
  torch.style.top = event.clientY + "px";

  memories.forEach(function (photo) {

    const rect = photo.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
      Math.pow(event.clientX - centerX, 2) +
      Math.pow(event.clientY - centerY, 2)
    );

    if (distance < 170) {
      photo.classList.add("revealed");
    }

  });

});


/* COLLECT IMPORTANT MEMORIES */

let found = 0;

importantPhotos.forEach(function (photo) {

  photo.addEventListener("click", function () {

    if (photo.dataset.found === "yes") return;

    photo.dataset.found = "yes";

    found++;

    memoryCount.textContent = found + " / 4";

    photo.style.opacity = "0";

    setTimeout(function () {
      photo.style.display = "none";
    }, 300);

    if (found === 4) {

      setTimeout(function () {
        roomComplete.classList.remove("hidden");
      }, 500);

    }

  });

});


/* GO TO PUZZLE */

memoryContinue.addEventListener("click", function () {

  darkRoom.classList.add("hidden");
  puzzleScreen.classList.remove("hidden");

});


/* PUZZLE DRAG AND DROP */

let draggedPhoto = null;

puzzlePhotos.forEach(function (photo) {

  photo.addEventListener("dragstart", function () {

    draggedPhoto = photo;

  });

  photo.addEventListener("dragend", function () {

    draggedPhoto = null;

  });

  photo.addEventListener("dragover", function (event) {

    event.preventDefault();

  });

  photo.addEventListener("drop", function (event) {

    event.preventDefault();

    if (draggedPhoto && draggedPhoto !== photo) {

      const photos = [...puzzleGrid.children];

      const draggedIndex = photos.indexOf(draggedPhoto);
      const targetIndex = photos.indexOf(photo);

      if (draggedIndex < targetIndex) {

        puzzleGrid.insertBefore(
          draggedPhoto,
          photo.nextSibling
        );

      } else {

        puzzleGrid.insertBefore(
          draggedPhoto,
          photo
        );

      }

    }

  });

});


/* CHECK PUZZLE */

checkOrder.addEventListener("click", function () {

  const currentOrder = [...puzzleGrid.children]
    .map(function (photo) {
      return photo.dataset.order;
    })
    .join("");

  if (currentOrder === "1234") {

    puzzleMessage.textContent = "✨ Memory restored.";

    setTimeout(function () {

      puzzleScreen.classList.add("hidden");
      photoStripScreen.classList.remove("hidden");

    }, 1200);

  } else {

    puzzleMessage.textContent =
      "Hmm... think about how the days actually went.";

  }

});


/* FINAL PAGE */

stripContinue.addEventListener("click", function () {

  photoStripScreen.classList.add("hidden");
  birthdayScreen.classList.remove("hidden");

});