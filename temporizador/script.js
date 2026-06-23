const buttonStart = document.getElementById("start")
const buttonPause = document.getElementById("pause")

let number = 0
let cron
let h2 = document.querySelector("#timer")

function start(){
    cron = setInterval(() => {
        number++
        h2.innerHTML = number
    }, 1000)
}

function pause (){
    clearInterval(cron)
}
buttonStart.addEventListener("click" , start)
buttonPause.addEventListener('click', pause)