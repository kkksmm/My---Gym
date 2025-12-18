const workoutVideo = document.getElementById("workoutVideo");
const workoutContent = document.getElementById("workoutContent");

const data = {
  chest:{
    video:"https://www.shutterstock.com/shutterstock/videos/3887767627/preview.webm",
    content:"<h2>Chest Workout</h2><ul><li>Bench Press</li></ul>"
  },
  back:{
    video:"https://www.shutterstock.com/shutterstock/videos/3471739299/preview.webm",
    content:"<h2>Back Workout</h2><ul><li>Pull-ups</li></ul>"
  }
};

function changeWorkout(type, btn){
  document.querySelectorAll(".buttons button").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  workoutVideo.src = data[type].video;
  workoutContent.innerHTML = data[type].content;
}

changeWorkout("chest", document.querySelector(".buttons button"));

let selectedSlot="";

function selectSlot(btn){
  document.querySelectorAll(".slots button").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  selectedSlot = btn.innerText;
}

function openQR(){
  document.getElementById("bookingForm").style.display="none";
  document.getElementById("qrPage").style.display="block";
  document.getElementById("summaryText").innerHTML =
    "Slot Selected: " + selectedSlot;
}

function goTop(){
  document.getElementById("qrPage").style.display="none";
  document.getElementById("bookingForm").style.display="block";
  window.scrollTo({top:0,behavior:"smooth"});
}

function shareWebsite(){
  navigator.share({
    title:'Power-Core GYM',
    url:window.location.href
  });
}
