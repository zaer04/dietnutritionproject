/*
  This is your site JavaScript code - you can add interactivity!
*/

// Print a message in the browser's dev tools console each time the page loads
// Use your menus or right-click / control-click and choose "Inspect" > "Console"
console.log("Hello 🌎");

/* 
Make the "Click me!" button move when the visitor clicks it:
- First add the button to the page by following the steps in the TODO 🚧
*/
const btn = document.querySelector("button"); // Get the button from the page
if (btn) {
  // Detect clicks on the button
  btn.onclick = function () {
    // The 'dipped' class in style.css changes the appearance on click
    btn.classList.toggle("dipped");
  };
}
function changeTitle() {
  var titleElement = document.getElementById("title");
  titleElement.textContent = "YES YOU!!";
}

var changeButton = document.getElementById("changeButton");
changeButton.addEventListener("click", changeTitle);

function changeColor() {
  var boxElement = document.querySelector(".content");
  boxElement.style.backgroundColor = "Tomato";
}

// Event listener for button click
var colorButton = document.getElementById("colorButton");
colorButton.addEventListener("click", changeColor);

const pics = ["https://cdn.glitch.global/fe68d752-796c-41c0-a1e6-a264153510b9/image_processing20201129-12907-5izbw1.gif?v=1682393439350", "https://cdn.glitch.global/fe68d752-796c-41c0-a1e6-a264153510b9/girl-exercise.gif?v=1682397194467", "https://cdn.glitch.global/fe68d752-796c-41c0-a1e6-a264153510b9/Fitness_7MinuteWorkout_FeatureImage_compressed.gif?v=1684809792608", "https://cdn.glitch.global/fe68d752-796c-41c0-a1e6-a264153510b9/giphy.gif?v=1684809796644", "https://cdn.glitch.global/fe68d752-796c-41c0-a1e6-a264153510b9/giphy1.gif?v=1684809800648", "https://cdn.glitch.global/fe68d752-796c-41c0-a1e6-a264153510b9/11-01-14-951_512.gif?v=1684809806784", "https://cdn.glitch.global/fe68d752-796c-41c0-a1e6-a264153510b9/working-out-workout.gif?v=1684809818476"];

const d = new Date();
document.getElementById("date").innerHTML = d;

let day = d.getDay();
//let day = 0;
document.getElementById("day").innerHTML = day;
document.getElementById("calendar_image").innerHTML = '<img src="' + pics[day] +'">';
document.getElementById("day_test_button").addEventListener("click", myFunction);

function myFunction (){

	day++;
	console.log(day);
	document.getElementById("day").innerHTML = day;
	if(day >= 7){
		day = 0;
	}
	if(day == 0){
	document.getElementById("calendar_image").innerHTML = '<img src="' + pics[0] +'">';
}
else if(day == 1){
   document.getElementById("calendar_image").innerHTML = '<img src="' + pics[1] +'">';
}
else if(day == 2){
   document.getElementById("calendar_image").innerHTML = '<img src="' + pics[2] +'">';
}
else if(day == 3){
   document.getElementById("calendar_image").innerHTML = '<img src="' + pics[3] +'">';
}
else if(day == 4){
   document.getElementById("calendar_image").innerHTML = '<img src="' + pics[4] +'">';
}
else if(day == 5){
   document.getElementById("calendar_image").innerHTML = '<img src="' + pics[5] +'">';
}
else if(day == 6){
   document.getElementById("calendar_image").innerHTML = '<img src="' + pics[6] +'">';
}
}
// ----- GLITCH STARTER PROJECT HELPER CODE -----

// Open file when the link in the preview is clicked
let goto = (file, line) => {
  window.parent.postMessage(
    { type: "glitch/go-to-line", payload: { filePath: file, line: line } },
    "*"
  );
};
// Get the file opening button from its class name
const filer = document.querySelectorAll(".fileopener");
filer.forEach((f) => {
  f.onclick = () => {
    goto(f.dataset.file, f.dataset.line);
  };
});
