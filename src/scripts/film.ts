// The film in "How it works". A short silent loop of it plays in the frame while the frame
// is on screen, and the film itself, with sound, takes its place when asked for.
// Without this script the frame keeps its still and the link opens the film's file.

const film = document.querySelector<HTMLElement>("[data-film]");
const frame = film?.querySelector<HTMLElement>(".film-frame");
const loop = film?.querySelector<HTMLVideoElement>(".film-loop");
const full = film?.querySelector<HTMLVideoElement>(".film-full");
const play = film?.querySelector<HTMLAnchorElement>(".film-play");
const label = play?.querySelector("span");
const hold = film?.querySelector<HTMLButtonElement>(".film-hold");

if (film && frame && loop && full && play && label && hold) {
  // Where global.css makes the frame square, the loop is the square cut.
  const narrow = matchMedia("(max-width: 640px)");
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

  // The loop starts by itself unless the visitor asked for less motion or less data.
  // Then, and after "Pause the loop", it waits for "Play the loop".
  let held = !matchMedia("(prefers-reduced-motion: no-preference)").matches || Boolean(saveData);
  let onScreen = false;
  let watching = false;

  const update = () => {
    film.dataset.showing = watching ? "film" : "loop";
    loop.hidden = watching;
    full.hidden = !watching;
    hold.hidden = watching;
    hold.textContent = held ? "Play the loop" : "Pause the loop";
    label.textContent = watching ? "Close the film" : "Watch the film";

    if (watching || held || !onScreen) {
      loop.pause();
      return;
    }
    const src = (narrow.matches ? loop.dataset.square : loop.dataset.wide) ?? "";
    if (loop.getAttribute("src") !== src) {
      // The still shows until the new cut has a frame of its own.
      loop.classList.remove("is-running");
      loop.setAttribute("src", src);
    }
    loop.play().catch((error: unknown) => {
      // A phone saving power refuses to start a video by itself: leave it to the button.
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        held = true;
        update();
      }
    });
  };

  loop.addEventListener("playing", () => loop.classList.add("is-running"));

  hold.addEventListener("click", () => {
    held = !held;
    update();
  });

  // The link is a link for a new tab or window; a plain click plays the film here.
  play.setAttribute("role", "button");
  play.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    watching = !watching;
    update();
    if (watching) full.play().catch(() => {});
    else full.pause();
  });
  play.addEventListener("keydown", (event) => {
    if (event.key !== " ") return;
    event.preventDefault();
    play.click();
  });

  full.addEventListener("ended", () => {
    full.currentTime = 0;
    watching = false;
    update();
  });

  narrow.addEventListener("change", update);
  new IntersectionObserver(
    ([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    },
    { threshold: 0.25 },
  ).observe(frame);
}
