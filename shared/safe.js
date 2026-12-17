(function () {
  var cfg = Object.assign({
    secretCode: "CHANGE-ME",
    clue: "",
    clueTitle: "Follow the map to find the treasure!",
    showMap: true,
    treasure: null,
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

  // ----- treasure map -----
  var placing = /[?&]place\b/.test(location.search);
  var xMark = $("treasureX");
  function putX(x, y) {
    xMark.style.left = x + "%";
    xMark.style.top = y + "%";
    xMark.removeAttribute("hidden");
  }
  if (cfg.showMap || placing) {
    document.querySelector(".note").classList.add("map-mode");
    $("mapWrap").hidden = false;
    if (cfg.treasure && typeof cfg.treasure.x === "number") putX(cfg.treasure.x, cfg.treasure.y);
  }

  // background stars
  var stars = document.querySelector(".stars");
  for (var i = 0; i < 40; i++) {
    var s = document.createElement("i");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = (Math.random() * 3) + "s";
    stars.appendChild(s);
  }

  // Setup mode: open the page with ?place at the end of the URL, then click
  // the map to get the numbers to paste into config.js.
  if (placing) {
    document.body.classList.add("placing");
    $("entry").classList.add("hidden");
    $("mapGrid").hidden = false;
    var readout = $("placeReadout");
    readout.hidden = false;
    readout.textContent = "Setup mode: click the map where the X should go.";
    $("mapWrap").addEventListener("click", function (e) {
      var r = this.getBoundingClientRect();
      var x = Math.round((e.clientX - r.left) / r.width * 1000) / 10;
      var y = Math.round((e.clientY - r.top) / r.height * 1000) / 10;
      putX(x, y);
      readout.textContent = "treasure: { x: " + x + ", y: " + y + " },";
    });
    var layer = $("noteLayer");
    layer.setAttribute("aria-hidden", "false");
    layer.classList.add("show");
    document.body.classList.add("revealed");
    return;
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
    document.body.classList.add("revealed");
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
