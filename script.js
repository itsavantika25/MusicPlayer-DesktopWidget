

const audio = document.getElementById("audio")
const cover = document.getElementById("cover")
const title = document.getElementById("title")
const artist = document.getElementById("artist")
const playBtn = document.getElementById("playBtn")
const playlistDiv = document.getElementById("playlist")
const progress = document.querySelector(".progress")
const dot = document.getElementById("progressDot")

let currentIndex = 0
let isDragging = false
const svg = document.querySelector(".progress-ring")


function loadSong(index){
currentIndex = index
audio.src = songs[index].src
cover.src = songs[index].cover
title.innerText = songs[index].title
artist.innerText = songs[index].artist

document.querySelectorAll(".playlist-item").forEach(item=>item.classList.remove("active"))
playlistDiv.children[index].classList.add("active")
}

function playPause(){
if(audio.paused){
audio.play()
cover.classList.add("rotate")
playBtn.innerHTML = '<i class="fas fa-pause"></i>'
}else{
audio.pause()
cover.classList.remove("rotate")
playBtn.innerHTML = '<i class="fas fa-play"></i>'
}
}

function prev(){
currentIndex--
if(currentIndex < 0) currentIndex = songs.length - 1
loadSong(currentIndex)
audio.play()
playBtn.innerHTML = '<i class="fas fa-pause"></i>'
cover.classList.add("rotate")
}

function next(){
currentIndex++
if(currentIndex >= songs.length) currentIndex = 0
loadSong(currentIndex)
audio.play()
playBtn.innerHTML = '<i class="fas fa-pause"></i>'
cover.classList.add("rotate")
}

const center = 120
const radius = 100
const circumference = 2 * Math.PI * radius

audio.addEventListener("timeupdate",()=>{
if(audio.duration){

const percent = audio.currentTime / audio.duration
const offset = circumference - percent * circumference
progress.style.strokeDashoffset = offset

const angle = percent * 2 * Math.PI - Math.PI / 2

const x = center + radius * Math.cos(angle)
const y = center + radius * Math.sin(angle)

dot.style.left = x - 5 + "px"
dot.style.top = y - 5 + "px"
}
})

//draggable dot
function seekFromEvent(e){
const rect = svg.getBoundingClientRect()
const centerX = rect.left + rect.width / 2
const centerY = rect.top + rect.height / 2

const dx = e.clientX - centerX
const dy = e.clientY - centerY

let angle = Math.atan2(dy, dx) + Math.PI / 2

if(angle < 0) angle += 2 * Math.PI

const percent = angle / (2 * Math.PI)

audio.currentTime = percent * audio.duration
}


svg.addEventListener("mousedown",(e)=>{
isDragging = true
seekFromEvent(e)
})

window.addEventListener("mousemove",(e)=>{
if(isDragging){
seekFromEvent(e)
}
})

window.addEventListener("mouseup",()=>{
isDragging = false
})



songs.forEach((song,index)=>{
const div = document.createElement("div")
div.classList.add("playlist-item")
div.innerText = song.title + " - " + song.artist
div.onclick = ()=>{
loadSong(index)
audio.play()
playBtn.innerHTML = '<i class="fas fa-pause"></i>'
cover.classList.add("rotate")
}
playlistDiv.appendChild(div)
})

loadSong(0)
