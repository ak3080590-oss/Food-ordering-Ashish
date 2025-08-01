document.addEventListener("DOMContentLoaded", function () {
    let cartCount = 0;
    let totalAmount = 0;

    const cartDisplay = document.querySelector(".cart span");
    const addToCartButtons = document.querySelectorAll("button");

    addToCartButtons.forEach(button => {
      button.addEventListener("click", function () {
        const card = this.closest(".card");
        const priceText = card.querySelector("p:last-of-type").textContent.trim();

        // Extract numeric price (handles formats like "Rs.360", "Half=180   //full=360", etc.)
        let priceMatch = priceText.match(/Rs\.\s*(\d+)/i);
        if (!priceMatch) {
          // Try matching for patterns like Half=180 or full=360
          priceMatch = priceText.match(/Half\s*=\s*(\d+)/i) || priceText.match(/full\s*=\s*(\d+)/i);
        }

        if (priceMatch) {
          const price = parseInt(priceMatch[1], 10);
          cartCount += 1;
          totalAmount += price;

          cartDisplay.textContent = `${cartCount} | Total: Rs.${totalAmount}`;
        } else {
          alert("Price not found or unrecognized format.");
        }
      });
    });
  });

