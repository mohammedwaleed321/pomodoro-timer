const minutes_show = document.getElementById("minutes");
const seconds_show = document.getElementById("seconds");
const start_btn = document.getElementById("start");
let minutes = 0;
let seconds = 0;
let sminutes = 0;
function workTime() {
    start_btn.style.display = "block";
    start_btn.style.textAlign = "center";
    minutes = 25;
    seconds = 0;
    sminutes = 25;
    minutes_show.textContent = minutes;
    seconds_show.textContent = seconds;
    document.body.style.backgroundColor = "rgba(226, 68, 68, 0.952)";
}
function breakTime() {
    start_btn.style.display = "block";
    start_btn.style.textAlign = "center";
    minutes = 5;
    seconds = 0;
    sminutes = 5;
    minutes_show.textContent = minutes;
    seconds_show.textContent = seconds;
    document.body.style.backgroundColor = "rgb(29, 136, 34)";
}
const wait = ms => new Promise(resolve => setTimeout(resolve, 1000));
async function time() {
    for(let i = 0; i < sminutes * 60;i++) {
        if(seconds == 0 && minutes > 0) {
            minutes--;
            seconds += 60;
        }
        seconds--;
        await wait(1000);
        seconds_show.textContent = seconds;
        minutes_show.textContent = minutes;
       
    }
    if(seconds == 0 && minutes == 0) {
        let speech = new SpeechSynthesisUtterance("Times's up!");
        window.SpeechSynthesis.speak(speech);
    }
}
function counting() {
    start_btn.style.display = "none";
    time();
}
function reset() {
    location.reload();
}