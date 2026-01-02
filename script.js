const songs = [
    {
        title: "Sad Hindi Song - Piano Ambience",
        artist: "DKFILMS",
        cover: "https://files.catbox.moe/23xxad.jpg",
        audio: "https://files.catbox.moe/edb29b.mp3"
    },
    {
        title: "ishq jalakar hinglish",
        artist: "INFINITENCSMUSIC",
        cover: "https://files.catbox.moe/h5nrm2.png",
        audio: "https://files.catbox.moe/xy1q1x.mp3"
    }
];

const audio = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressFill = document.getElementById("progressFill");
const progressBar = document.getElementById("progressBar");
const cover = document.getElementById("coverImage");
const albumCover = document.getElementById("albumCover");
const title = document.getElementById("songTitle");
const artist = document.getElementById("songArtist");
const playlist = document.getElementById("playlist");
const volume = document.getElementById("volumeSlider");


let index = 0;
let isPlaying = false;

function loadSong(i) {
    const song = songs[i];
    audio.src = song.audio;
    cover.src = song.cover;
    title.textContent = song.title;
    artist.textContent = song.artist;
}

function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸";
    albumCover.classList.add("playing");
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
    albumCover.classList.remove("playing");
}

playBtn.onclick = () => isPlaying ? pauseSong() : playSong();

nextBtn.onclick = () => {
    index = (index + 1) % songs.length;
    loadSong(index);
    playSong();
};

prevBtn.onclick = () => {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    playSong();
};

audio.ontimeupdate = () => {
    progressFill.style.width = (audio.currentTime / audio.duration) * 100 + "%";
};

progressBar.onclick = e => {
    audio.currentTime = (e.offsetX / progressBar.clientWidth) * audio.duration;
};

volume.oninput = () => audio.volume = volume.value / 100;

loadSong(index);
//time
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");

function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

audio.onloadedmetadata = () => {
    totalTimeEl.textContent = formatTime(audio.duration);
};

audio.ontimeupdate = () => {
    if (!audio.duration) return;

    progressFill.style.width =
        (audio.currentTime / audio.duration) * 100 + "%";

    currentTimeEl.textContent = formatTime(audio.currentTime);
};

