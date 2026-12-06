const players = document.querySelectorAll(".work-card audio");

players.forEach(player => {
  player.addEventListener("play", () => {
    players.forEach(otherPlayer => {
      if (otherPlayer !== player) otherPlayer.pause();
    });
  });

  player.addEventListener("error", () => {
    player.nextElementSibling.hidden = false;
  });
});
