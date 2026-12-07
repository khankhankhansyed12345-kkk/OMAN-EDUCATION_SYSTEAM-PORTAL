// Separate JavaScript for Schools in Oman Page (schools.html)

const mediaInfoBtn = document.getElementById("mediaInfoBtn");
const video = document.getElementById("schoolVideo");
const audio = document.getElementById("schoolAudio");
const statusText = document.getElementById("mediaStatus");

function updateMediaStatus() {
  const videoState = video.paused ? "Paused" : "Playing";
  const audioState = audio.paused ? "Paused" : "Playing";
  statusText.textContent = `🎥 Video: ${videoState} | 🎧 Audio: ${audioState}`;
}

mediaInfoBtn.addEventListener("click", updateMediaStatus);
video.addEventListener("play", updateMediaStatus);
video.addEventListener("pause", updateMediaStatus);
audio.addEventListener("play", updateMediaStatus);
audio.addEventListener("pause", updateMediaStatus);