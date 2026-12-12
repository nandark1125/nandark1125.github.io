$(document).ready(function () {
  // Change these names, bouquet icons and messages whenever you like.
  const bouquets = [
    {
      icon: "💐",
      name: "Softly Yours",
      caption: "A gentle little bloom",
      message: "Bloom at your own pace. There is no need to rush.",
      glow: "#eadcf4"
    },
    {
      icon: "🌷",
      name: "Pink Daydream",
      caption: "A touch of sweetness",
      message: "Little things can make an ordinary day beautiful.",
      glow: "#f6e0eb"
    },
    {
      icon: "🌸",
      name: "Blossom Wishes",
      caption: "A lovely wish",
      message: "May your days be filled with quiet, happy moments.",
      glow: "#f8e2ec"
    },
    {
      icon: "🌹",
      name: "Velvet Rose",
      caption: "Classic and graceful",
      message: "Keep a little softness in your heart, always.",
      glow: "#f3dce7"
    },
    {
      icon: "🪻",
      name: "Lavender Haze",
      caption: "A peaceful feeling",
      message: "Take a deep breath. You are allowed to slow down.",
      glow: "#e8e0f6"
    },
    {
      icon: "🌻",
      name: "Golden Sunshine",
      caption: "A little bit of joy",
      message: "Somewhere, something wonderful is waiting to bloom.",
      glow: "#f7edcf"
    }
  ];

  const $gallery = $("#bouquetGallery");

  bouquets.forEach(function (bouquet, index) {
    const card = `
      <div class="col-6 col-md-4">
        <button class="bouquet-card" type="button"
          data-index="${index}"
          style="--glow: ${bouquet.glow}"
          aria-label="Open ${bouquet.name} bouquet">
          <span class="bouquet-emoji">${bouquet.icon}</span>
          <span class="bouquet-name">${bouquet.name}</span>
          <span class="bouquet-caption">${bouquet.caption}</span>
        </button>
      </div>
    `;
    $gallery.append(card);
  });

  const petalColors = [
    "#e8c9e8", "#f3c8dc", "#f6dce8",
    "#d9c8ef", "#fff0f5", "#d8d0ee"
  ];

  function createPetalBurst(originX, originY) {
    const $layer = $("#petalLayer");
    const petalCount = 38;

    for (let i = 0; i < petalCount; i++) {
      const angle = (Math.PI * 2 * i) / petalCount + Math.random() * 0.35;
      const distance = 90 + Math.random() * 210;
      const driftX = Math.cos(angle) * distance + (Math.random() * 100 - 50);
      const fallY = Math.sin(angle) * distance - (100 + Math.random() * 260);
      const size = 8 + Math.random() * 13;
      const duration = 1.8 + Math.random() * 1.8;
      const rotation = (Math.random() * 900 - 450) + "deg";
      const color = petalColors[Math.floor(Math.random() * petalColors.length)];

      const $petal = $("<span class='petal'></span>");
      $petal.css({
        left: originX + "px",
        top: originY + "px",
        "--size": size + "px",
        "--duration": duration + "s",
        "--drift-x": driftX + "px",
        "--fall-y": fallY + "px",
        "--rotation": rotation,
        "--petal-color": color
      });

      $layer.append($petal);
      setTimeout(function () {
        $petal.remove();
      }, duration * 1000 + 150);
    }

    // A few petals drift down from the top to complete the falling-flower effect.
    for (let j = 0; j < 12; j++) {
      const $fallingPetal = $("<span class='petal'></span>");
      const left = Math.random() * window.innerWidth;
      const size = 7 + Math.random() * 11;
      const duration = 2.8 + Math.random() * 2.2;

      $fallingPetal.css({
        left: left + "px",
        top: "-20px",
        "--size": size + "px",
        "--duration": duration + "s",
        "--drift-x": (Math.random() * 180 - 90) + "px",
        "--fall-y": (window.innerHeight + 60) + "px",
        "--rotation": (Math.random() * 720 - 360) + "deg",
        "--petal-color": petalColors[Math.floor(Math.random() * petalColors.length)]
      });

      $layer.append($fallingPetal);
      setTimeout(function () {
        $fallingPetal.remove();
      }, duration * 1000 + 150);
    }
  }

  // jQuery click event: reveal a message and launch the flower petals.
  $(document).on("click", ".bouquet-card", function () {
    const index = Number($(this).attr("data-index"));
    const bouquet = bouquets[index];
    const rect = this.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    $(".bouquet-card").removeClass("selected");
    $(this).addClass("selected");

    $("#messageText").text(bouquet.message);
    $("#messageCard").removeClass("show");

    setTimeout(function () {
      $("#messageCard").addClass("show");
    }, 80);

    createPetalBurst(originX, originY);
  });
});
