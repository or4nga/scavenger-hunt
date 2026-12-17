(function () {
  var cfg = Object.assign({
    secretCode: "CHANGE-ME",
    clue: "Look under the ________",
    clueTitle: "Your next clue:",
    pageTitle: "The Secret Safe",
    prompt: "Enter the secret code to unlock the safe!"
  }, window.HUNT_CONFIG || {});

  var $ = function (id) { return document.getElementById(id); };
  var normalize = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ""); };

  document.title = cfg.pageTitle;
  $("title").textContent = cfg.pageTitle;
  $("prompt").textContent = cfg.prompt;
  $("noteTitle").textContent = cfg.clueTitle;
  $("noteTitle").style.display = cfg.clueTitle ? "" : "none";
  $("noteClue").textContent = cfg.clue;

  // background stars
  var stars = document.querySelector(".stars");
  for (var i = 0; i < 40; i++) {
    var s = document.createElement("i");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = (Math.random() * 3) + "s";
    stars.appendChild(s);
  }

  var input = $("code");
  setTimeout(function () { input.focus(); }, 300);

  var wrongMsgs = ["Hmm, that's not it. Try again!", "Nope! Keep thinking...", "Not quite! Check your clue again."];
  var wrongCount = 0, unlocked = false;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  $("form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (unlocked) return;
    var guess = input.value;
    if (!guess.trim()) return;

    if (normalize(guess) === normalize(cfg.secretCode)) {
      unlocked = true;
      openSafe();
    } else {
      var fb = $("feedback");
      fb.className = "feedback";
      fb.textContent = wrongMsgs[wrongCount++ % wrongMsgs.length];
      var safe = $("safe");
      safe.classList.remove("shake"); void safe.offsetWidth; safe.classList.add("shake");
      input.select();
    }
  });

  async function openSafe() {
    input.blur();
    var fb = $("feedback");
    fb.className = "feedback ok";
    fb.textContent = "Correct! Unlocking...";

    $("dial").style.transform = "rotate(-1080deg)";
    await wait(1300);
    $("dial").style.transform = "rotate(-1000deg)";
    await wait(500);
    $("light").classList.add("green");
    $("handle").classList.add("turned");
    await wait(600);
    $("entry").classList.add("hidden");
    $("door").classList.add("open");
    $("glow").style.opacity = "1";
    await wait(1300);
    $("folded").style.opacity = "0";
    var layer = $("noteLayer");
    layer.setAttribute("aria-hidden", "false");
    layer.classList.add("show");
    confetti();
  }

  function confetti() {
    var colors = ["#f6c544", "#ff6b6b", "#4dabf7", "#3ddc84", "#c77dff", "#ff922b"];
    for (var i = 0; i < 90; i++) {
      var c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = (2.2 + Math.random() * 2) + "s";
      c.style.animationDelay = (Math.random() * .8) + "s";
      c.style.borderRadius = Math.random() > .5 ? "50%" : "2px";
      document.body.appendChild(c);
      c.addEventListener("animationend", function () { this.remove(); });
    }
  }
})();
