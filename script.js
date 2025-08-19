let hand=document.getElementsByTagName('img')
let hours=new Date().getHours()
let minute=new Date().getMinutes()
let second=new Date().getSeconds()


hand[0].style.transform=`rotate(${(hours*30) + (minute*0.5)}deg)`//8:00:03  
hand[1].style.transform=`rotate(${minute*6}deg)`//1 minute=360deg
hand[2].style.transform=`rotate(${second*6}deg)`

setInterval(()=>{
    second = second+1
    minute = minute + 0.0167
    hours = hour + 0.000278
    hand[2].style.transform = `rotate(${second*6}deg)`
    hand[1].style.transform = `rotate(${minute*6}deg)`
    hand[0].style.transform = `rotate(${(hours*30) + (minute*0.5)}deg)`
}, 990)