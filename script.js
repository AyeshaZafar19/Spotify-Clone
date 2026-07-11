console.log("Lets write javascript")
let currentSong=new Audio();
let songs;




async function getSongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/")
    let response = await a.text();
    console.log(response)
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split("/songs/")[1])
        }
    }
    return songs
}
const playMusic=(track)=>{
  
    currentSong.src="/songs/" + track;
    currentSong.play()
    play.src="pause.svg"
}




async function main() {
    
songs = await getSongs();
    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0];
    for (const song of songs) {
        songUL.innerHTML= songUL.innerHTML + `<li> <img class="invert" src="music.svg" alt="">
                            <div class="info">
                                <div> ${song.replaceAll("%20"," " )}</div>
                                <div> Ayesha </div>
                            </div>
                            <div class="playnow">
                                <span>Play Now</span>
                                <img class="invert" src="play.svg" alt="">
                            </div>
                            </li>`;
       
    }
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click" , element=>{
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
        
    })

    play.addEventListener("click",()=>{
        if(currentSong.paused){
            currentSong.play();
            play.src="pause.svg";
        }
        else{
            currentSong.pause();
            play.src="play.svg";
        }
    })

   

    previous.addEventListener("click", ()=>{

        console.log("Previous clicked")
        console.log(currentSong)
         let index= songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if ((index-1) >= 0){
             playMusic(songs[ index-1]);

        }
       
        
        
    })

    next.addEventListener("click", ()=>{
        currentSong.pause()
        console.log("Next clicked");

        let index= songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if ((index+1) < songs.length-1){
            playMusic(songs [index+1]);

        }
        
         

    })
//     previous.addEventListener("click", () => {
//     console.log("Previous clicked");
//     console.log(currentSong);

//     let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
//     if ((index - 1) >= 0) {
//         playMusic(songs[index - 1]);
//     }
// });

// next.addEventListener("click", () => {
//     console.log("Next clicked");

//     let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
//     if ((index + 1) < songs.length) {
//         playMusic(songs[index + 1]);
//     }
// });


  
}
main()

