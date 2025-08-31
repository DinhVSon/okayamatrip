
      function scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
      function handleScrollAnimation() {
        const elements = document.querySelectorAll(".fade-in");

        elements.forEach((element) => {
          const elementTop = element.getBoundingClientRect().top;
          const elementVisible = 150;

          if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add("visible");
          }
        });
      }

      window.addEventListener("scroll", handleScrollAnimation);

      document.addEventListener("DOMContentLoaded", function () {
        handleScrollAnimation();
      });

      document.querySelectorAll("button, .btn").forEach((button) => {
        button.addEventListener("click", function () {
          this.style.transform = "scale(0.95)";
          setTimeout(() => {
            this.style.transform = "";
          }, 150);
        });
      });

      function orderProduct(type) {
        alert(
          `${
            type === "premium" ? "プレミアム桃セット" : "商品"
          }にご興味をお持ちいただき、ありがとうございます！すぐにご連絡いたします。`
        );
      }

      function bookExperience(type) {
        alert(
          `${
            type === "picking" ? "桃狩り体験" : "体験"
          }にお申し込みいただき、ありがとうございます！予約を確認いたします。`
        );
      }

      function bookTour(type) {
        alert(
          `${
            type === "momotaro" ? "桃太郎ツアー" : "ツアー"
          }にお申し込みいただき、ありがとうございます！素晴らしい旅があなたを待っています。`
        );
      }

      function bookAdventure() {
        alert(
          "あなたの桃太郎の旅がまもなく始まります！詳細を手配するためにご連絡いたします。"
        );
      }

      function contact() {
        alert(
          "お問い合わせいただき、ありがとうございます！できるだけ早くご返信いたします。"
        );
      }

      function subscribeNewsletter() {
        const email = document.getElementById("emailInput").value;
        if (email && email.includes("@")) {
          alert(
            "ニュースレターにご登録いただき、ありがとうございます！最新情報をお送りいたします。"
          );
          document.getElementById("emailInput").value = "";
        } else {
          alert("有効なメールアドレスを入力してください。");
        }
      }

      document.querySelectorAll(".product-card").forEach((card) => {
        card.addEventListener("mouseenter", function () {
          this.style.transform = "translateY(-10px) scale(1.02)";
        });

        card.addEventListener("mouseleave", function () {
          this.style.transform = "translateY(0) scale(1)";
        });
      });

      window.addEventListener("scroll", function () {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector(".hero");
        if (hero) {
          hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
      });

      (function () {
        function c() {
          var b = a.contentDocument || a.contentWindow.document;
          if (b) {
            var d = b.createElement("script");
            d.innerHTML =
              "window.__CF$cv$params={r:'97749f93c689fcb9',t:'MTc1NjU2MDQyMy4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";
            b.getElementsByTagName("head")[0].appendChild(d);
          }
        }
        if (document.body) {
          var a = document.createElement("iframe");
          a.height = 1;
          a.width = 1;
          a.style.position = "absolute";
          a.style.top = 0;
          a.style.left = 0;
          a.style.border = "none";
          a.style.visibility = "hidden";
          document.body.appendChild(a);
          if ("loading" !== document.readyState) c();
          else if (window.addEventListener)
            document.addEventListener("DOMContentLoaded", c);
          else {
            var e = document.onreadystatechange || function () {};
            document.onreadystatechange = function (b) {
              e(b);
              "loading" !== document.readyState &&
                ((document.onreadystatechange = e), c());
            };
          }
        }
      })();
