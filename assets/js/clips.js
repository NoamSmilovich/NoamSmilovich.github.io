// Muted looping clips: play while on screen, never for reduced-motion visitors, with a pause/play button.
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".clip").forEach(function (clip) {
    var video = clip.querySelector("video");
    var button = clip.querySelector(".clip__toggle");
    if (!video) return;
    video.muted = true;
    var held = reduce;
    var visible = false;

    function sync() {
      if (!button) return;
      var paused = video.paused;
      button.setAttribute("aria-label", paused ? "Play video" : "Pause video");
      button.innerHTML = '<i class="fas fa-' + (paused ? "play" : "pause") + '" aria-hidden="true"></i>';
    }

    function play() {
      var p = video.play();
      if (p && p.catch) p.catch(sync);
    }

    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);

    if (button) {
      button.addEventListener("click", function () {
        held = !video.paused;
        if (held) video.pause(); else play();
      });
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !held) play();
        else if (!visible) video.pause();
      }, { threshold: 0.25 }).observe(video);
    } else if (!held) {
      play();
    }

    sync();
  });
})();
