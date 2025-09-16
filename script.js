const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("playPauseBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const seekSlider = document.getElementById("seekSlider");
const volumeSlider = document.getElementById("volumeSlider");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const trackNameEl = document.getElementById("trackName");
const trackArtistEl = document.getElementById("trackArtist");
const playlistList = document.getElementById("playlistList");
const autoplayToggle = document.getElementById("autoplayToggle");
const artImg = document.getElementById("artImg");
const nowPlayingEl = document.getElementById("nowPlaying");
const muteBtn = document.getElementById("muteBtn");

let isPlaying = false;
let currentIndex = 0;

// === Your music list ===
const music_list = [
  {
    img: "https://www.pagalworld.org.im/thumb/data/sft6/2617_resize1x_300x300.webp",
    name: "Sapphire",
    artist: "Arijit Singh & ED Sheeran",
    music: "music/Spphire.mp3"
  },
  {
    img: "https://rollingstoneindia.com/wp-content/uploads/2025/01/Aditya-Rikhari-tour.jpg",
    name: "Sahiba",
    artist: "Aditya Rikhari",
    music: "music/Sahiba.mp3"
  },
  {
    img: "https://static.toiimg.com/thumb/msid-123610493,width-1070,height-580,imgsize-26800,resizemode-75,overlay-toi_sw,pt-32,y_pad-40/photo.jpg",
    name: "AZUL",
    artist: "Guru Randhawa",
    music: "music/AZUL.mp3"
  },
  {
    img: "https://i.scdn.co/image/ab67616d0000b2730961aa2e7a0495294eb329e3",
    name: "Paro",
    artist: "Aditya Rikhari",
    music: "music/Parro.mp3"
  },
  {
    img: "https://www.pagalworld.org.im/thumb/data/sft6/2554_resize1x_300x300.webp",
    name: "Pal Pal",
    artist: "Afusic",
    music: "music/Pal Pal.mp3"
  },
  {
    img: "https://i.ytimg.com/vi/2yeRRm9AIxI/maxresdefault.jpg",
    name: "Pyaar Hota Kayi Baar Hai",
    artist: "Arijit Singh",
    music: "music/Pyaar Hota Kayi Baar Hai.mp3"
  }
];

// Render playlist
function renderPlaylist() {
  playlistList.innerHTML = "";
  music_list.forEach((track, i) => {
    const li = document.createElement("li");
    li.textContent = `${track.name} — ${track.artist}`;
    if (i === currentIndex) li.classList.add("active");
    li.addEventListener("click", () => {
      loadTrack(i);
      playTrack();
    });
    playlistList.appendChild(li);
  });
}

// Load a track
function loadTrack(index) {
  if (index < 0) index = music_list.length - 1;
  if (index >= music_list.length) index = 0;
  currentIndex = index;
  const track = music_list[currentIndex];
  audio.src = track.music;
  trackNameEl.textContent = track.name;
  trackArtistEl.textContent = track.artist;
  artImg.src = track.img;
  nowPlayingEl.textContent = `Playing ${currentIndex + 1} of ${music_list.length}`;
  renderPlaylist();
}

// Play/Pause
function playTrack() {
  audio.play();
  isPlaying = true;
  playPauseBtn.textContent = "⏸";
}
function pauseTrack() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.textContent = "▶️";
}
playPauseBtn.addEventListener("click", () => {
  if (!audio.src) loadTrack(currentIndex);
  isPlaying ? pauseTrack() : playTrack();
});

// Next/Prev
nextBtn.addEventListener("click", () => {
  loadTrack(currentIndex + 1);
  playTrack();
});
prevBtn.addEventListener("click", () => {
  loadTrack(currentIndex - 1);
  playTrack();
});

// Seek
seekSlider.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (seekSlider.value / 100) * audio.duration;
  }
});
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    seekSlider.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

// Volume
volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
});
muteBtn.addEventListener("click", () => {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? "🔈" : "🔊";
});

// Autoplay
audio.addEventListener("ended", () => {
  if (autoplayToggle.checked) {
    loadTrack(currentIndex + 1);
    playTrack();
  } else {
    pauseTrack();
  }
});

// Helper
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// Init
renderPlaylist();
loadTrack(0);
