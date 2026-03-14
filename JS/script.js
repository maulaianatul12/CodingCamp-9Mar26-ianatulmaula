// CLOCK

function updateClock(){

let now = new Date()

document.getElementById("clock").innerText =
now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})

document.getElementById("date").innerText =
now.toDateString()

let hour = now.getHours()

let greeting=""

if(hour<12) greeting="Good Morning"
else if(hour<18) greeting="Good Afternoon"
else greeting="Good Evening"

document.getElementById("greeting").innerText=greeting

}

setInterval(updateClock,1000)


// THEME TOGGLE

const toggle=document.getElementById("toggleTheme")

toggle.onclick=function(){

document.body.classList.toggle("light")

if(document.body.classList.contains("light"))
toggle.innerText="☀️"
else
toggle.innerText="🌙"

}


// TIMER

let time=1500
let timer=null

function updateTimer(){

let m=Math.floor(time/60)
let s=time%60

document.getElementById("timer").innerText=
m+":"+(s<10?"0"+s:s)

}

document.getElementById("start").onclick=function(){

if(timer) return

timer=setInterval(()=>{

time--
updateTimer()

if(time<=0){

clearInterval(timer)
alert("Pomodoro finished")

}

},1000)

}

document.getElementById("stop").onclick=function(){

clearInterval(timer)
timer=null

}

document.getElementById("reset").onclick=function(){

clearInterval(timer)
timer=null
time=1500
updateTimer()

}

updateTimer()



// TASKS

let tasks=JSON.parse(localStorage.getItem("tasks"))||[]

function saveTasks(){

localStorage.setItem("tasks",JSON.stringify(tasks))

}

function renderTasks(){

let list=document.getElementById("taskList")

list.innerHTML=""

tasks.forEach((task,i)=>{

let li=document.createElement("li")

li.innerHTML=`
<input type="checkbox" ${task.done?"checked":""}>
<span>${task.text}</span>
<button>X</button>
`

li.querySelector("input").onclick=function(){

task.done=!task.done
saveTasks()
renderTasks()

}

li.querySelector("button").onclick=function(){

tasks.splice(i,1)
saveTasks()
renderTasks()

}

list.appendChild(li)

})

updateProgress()

}

document.getElementById("addTask").onclick=function(){

let input=document.getElementById("taskInput")

if(input.value==="") return

tasks.push({text:input.value,done:false})

input.value=""

saveTasks()
renderTasks()

}

function updateProgress(){

let done=tasks.filter(t=>t.done).length

let percent=tasks.length?
Math.round(done/tasks.length*100):0

document.getElementById("progressBar").style.width=percent+"%"

document.getElementById("progressText").innerText=
percent+"% completed"

}

renderTasks()



// LINKS

let links=JSON.parse(localStorage.getItem("links"))||[]

function saveLinks(){

localStorage.setItem("links",JSON.stringify(links))

}

function renderLinks(){

let div=document.getElementById("links")

div.innerHTML=""

links.forEach(link=>{

let a=document.createElement("a")

a.href=link.url
a.target="_blank"
a.innerText=link.name

div.appendChild(a)

})

}

document.getElementById("addLink").onclick=function(){

let name=document.getElementById("linkName").value
let url=document.getElementById("linkURL").value

if(!name||!url) return

links.push({name,url})

saveLinks()
renderLinks()

}

renderLinks()