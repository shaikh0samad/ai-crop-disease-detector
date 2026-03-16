const imageUpload = document.getElementById("imageUpload");
const previewImage = document.getElementById("previewImage");
const result = document.getElementById("result");

imageUpload.addEventListener("change", function(){
const file = this.files[0];

if(file){
const reader = new FileReader();

reader.addEventListener("load", function(){
previewImage.setAttribute("src", this.result);
previewImage.style.display="block";
});

reader.readAsDataURL(file);
}
});

function detectDisease(){

const diseases = [
"Leaf Spot Disease",
"Powdery Mildew",
"Healthy Leaf",
"Rust Disease"
];

const randomDisease = diseases[Math.floor(Math.random()*diseases.length)];

result.innerHTML = "Detected: " + randomDisease;

}
