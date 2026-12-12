// ================================
// Birthday Countdown: January 2, 2027
// ================================
$(function () {
  const targetDate = new Date("January 2, 2027 00:00:00").getTime();

  function updateCountdown() {
    const timer = document.getElementById("countdown");
    if (!timer) return;

    const distance = targetDate - Date.now();

    if (distance <= 0) {
      timer.innerHTML = '<h2 class="text-white">Happy Birthday, Bestie! 🎂</h2>';
      return;
    }

    $("#days").text(Math.floor(distance / 86400000));
    $("#hours").text(Math.floor((distance % 86400000) / 3600000));
    $("#minutes").text(Math.floor((distance % 3600000) / 60000));
    $("#seconds").text(Math.floor((distance % 60000) / 1000));
  }

  updateCountdown();
  if (document.getElementById("countdown")) {
    setInterval(updateCountdown, 1000);
  }

  // Mystery gift: jQuery click + reveal
  $("#giftBox").on("click", function () {
    $(this).addClass("gift-open").fadeOut(250, function () {
      $("#giftReveal").fadeIn(700);
    });
  });

  // Confetti buttons
  $("#celebrateBtn, #finalCelebrate").on("click", function () {
    launchConfetti();
  });

  function launchConfetti() {
    if (typeof confetti !== "function") return;
    confetti({
      particleCount: 130,
      spread: 85,
      origin: { y: 0.65 },
      colors: ["#ead8ff", "#cba7f4", "#ffffff", "#f6c8e8"]
    });
    setTimeout(() => confetti({
      particleCount: 70,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.65 },
      colors: ["#ead8ff", "#cba7f4", "#ffffff"]
    }), 220);
    setTimeout(() => confetti({
      particleCount: 70,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.65 },
      colors: ["#ead8ff", "#cba7f4", "#ffffff"]
    }), 420);
  }

  // Secret letter password.
  // Change this demo password before sharing the website.
  const LETTER_PASSWORD = "bestie2027";

  $("#unlockLetter").on("click", function () {
    const entered = $("#letterPassword").val().trim();
    if (entered === LETTER_PASSWORD) {
      $("#passwordFeedback").text("Unlocked! This letter is for you 💜").css("color", "#d8ffd9");
      $("#secretLetter").stop(true, true).fadeIn(900);
      $(this).prop("disabled", true).text("Letter unlocked 💌");
    } else {
      $("#passwordFeedback").text("That password doesn't match. Try again!").css("color", "#ffe0e9");
      $("#letterPassword").trigger("focus");
    }
  });

  $("#letterPassword").on("keydown", function (event) {
    if (event.key === "Enter") $("#unlockLetter").trigger("click");
  });

  // Friendship quiz
  const quizQuestions = [
    {
      question: "Which one makes the best friendship memory?",
      answers: ["Random laughs together", "Taking a perfect selfie", "Sharing snacks"],
      correct: 0,
      feedback: "Exactly! The little moments become the biggest memories. 💜"
    },
    {
      question: "What's the best thing to give a bestie?",
      answers: ["A kind message", "A little surprise", "Time and support"],
      correct: 2,
      feedback: "Yes! Being there for each other means so much. 🫶"
    },
    {
      question: "What should we collect more of this year?",
      answers: ["More adventures", "More funny photos", "More happy memories"],
      correct: 2,
      feedback: "All of them! Let's make this year unforgettable. ✨"
    }
  ];

  let questionIndex = 0;

  function showQuestion() {
    const q = quizQuestions[questionIndex];
    if (!q || !$("#quizQuestion").length) return;
    $("#quizQuestion").text(q.question);
    $("#quizOptions").empty();
    q.answers.forEach((answer, index) => {
      $("<button>")
        .addClass("quiz-option")
        .attr("type", "button")
        .text(answer)
        .on("click", function () {
          $("#quizOptions button").prop("disabled", true);
          $(this).addClass("selected");
          $("#quizFeedback").text(index === q.correct ? q.feedback : "A lovely choice! Friendship is about enjoying the little things. 💜");
          $("#nextQuestion").show();
        })
        .appendTo("#quizOptions");
    });
    $("#quizFeedback").text("");
    $("#nextQuestion").hide();
  }

  if ($("#quizQuestion").length) showQuestion();

  $("#nextQuestion").on("click", function () {
    questionIndex += 1;
    if (questionIndex >= quizQuestions.length) {
      $("#quizQuestion").text("You did it, Bestie! 🎉");
      $("#quizOptions").html("<p class='text-white'>Thanks for playing. Here's to our friendship!</p>");
      $("#quizFeedback").text("You deserve all the happiness in the world. 💜");
      $(this).hide();
    } else {
      showQuestion();
    }
  });

  // Scratch card: mouse + touch support
  const canvas = document.getElementById("scratchCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const card = canvas.parentElement;
    let drawing = false;
    let scratched = false;

    function setupScratch() {
      const rect = card.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      gradient.addColorStop(0, "#c9a3ed");
      gradient.addColorStop(1, "#8056a4");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = "#fff";
      ctx.font = "600 18px DM Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Scratch here ✨", rect.width / 2, rect.height / 2 + 6);
    }

    function pointFromEvent(event) {
      const rect = canvas.getBoundingClientRect();
      const touch = event.touches ? event.touches[0] : event;
      return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
    }

    function scratch(event) {
      if (!drawing) return;
      event.preventDefault();
      const p = pointFromEvent(event);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 19, 0, Math.PI * 2);
      ctx.fill();
      scratched = true;
    }

    canvas.addEventListener("pointerdown", event => {
      drawing = true;
      scratch(event);
    });
    canvas.addEventListener("pointermove", scratch);
    window.addEventListener("pointerup", () => { drawing = false; });

    setupScratch();
    window.addEventListener("resize", () => {
      if (!scratched) setupScratch();
    });
  }

  // Virtual cake: tap candle to blow it out
  function blowCandle() {
    $(".flame").addClass("out");
    $("#wishMessage").text("Wish made! May it come true. ✨");
    launchConfetti();
  }
  $("#candle").on("click keydown", function (event) {
    if (event.type === "click" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      blowCandle();
    }
  });

  // Final surprise reveal
  $("#finalCelebrate").on("click", function () {
    $("#finalMessage").fadeIn(800);
    $(this).text("Birthday magic! 💜");
  });

  // Background music player
  const audio = document.getElementById("birthdayAudio");
  $("#musicToggle").on("click", async function () {
    if (!audio) return;
    try {
      if (audio.paused) {
        await audio.play();
        $(this).text("Ⅱ Pause birthday music");
      } else {
        audio.pause();
        $(this).text("▶ Play birthday music");
      }
    } catch (error) {
      $(this).text("Add your music file first 🎵");
    }
  });
});