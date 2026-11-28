
// PROJECT VILLAIN
// Official Website

document.addEventListener("DOMContentLoaded", () => {

  const menuButton = document.getElementById("menuButton");
  const navigation = document.getElementById("navigation");
  const trailer = document.getElementById("trailer");

  // メニューの開閉
  function closeMenu() {
    navigation.hidden = true;
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", "false");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = !navigation.hidden;

    if (isOpen) {
      closeMenu();
    } else {
      navigation.hidden = false;
      menuButton.textContent = "✕";
      menuButton.setAttribute("aria-expanded", "true");
    }
  });

  // メニュー選択後に閉じる
  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // メニューの外側を押すと閉じる
  document.addEventListener("click", event => {
    if (!navigation.contains(event.target) &&
        !menuButton.contains(event.target)) {
      closeMenu();
    }
  });

  // ESCキーで閉じる
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // 告知動画の再生設定
  if (trailer) {
    trailer.muted = true;
    trailer.playsInline = true;

    trailer.play().catch(() => {
      console.log("手動再生を待機中");
    });
  }

});


// =================================
// STORY フェードイン演出
// =================================

document.addEventListener("DOMContentLoaded", () => {

  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const storyChapters =
    document.querySelectorAll(".story-chapter");

  const storyObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add(
            "story-visible"
          );

          storyObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  storyChapters.forEach(chapter => {

    chapter.classList.add("story-pending");
    storyObserver.observe(chapter);

  });

});
