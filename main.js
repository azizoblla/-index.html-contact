//menu code

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

//hero section code let shoes img change with background

const shoes = document.querySelector(".shoes");
const hero = document.querySelector(".hero");

  const shoesData =[

{
img:'images/shoes1 img.png',
background:'black',
},
{
img:'images/shoes2 img.png',
background:'#8adc0c',
},
{
img:'images/shoes3 img.png',
background:'orange'
},
{
img:'images/shoes4 img.png',
background:'#795379'
},

]
 let currentIndex = 0;

 function showshoes(){
shoes.src = shoesData[currentIndex].img;
hero.style.background = shoesData[currentIndex].background;

 }
showshoes()

setInterval(()=>{
shoes.style.transform = 'translateY(150px)'
shoes.classList.remove('slide-in');
shoes.classList.add('slide-out');
 
setTimeout(() => {
    currentIndex++;
if(currentIndex >= shoesData.length){
    currentIndex = 0
}
shoes.src = shoesData[currentIndex].img;
hero.style.background = shoesData[currentIndex].background;

setTimeout(()=>{

 shoes.style.transform = 'translateY(0)'
shoes.style.opacity = '1';

 

},50)



},500);

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;


    const phoneNumber = "212613906641";


    const whatsappMessage =
        `Hello NEVYO,

Name: ${name}
Email: ${email}

Message:
${message}`;


    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;


    window.open(whatsappURL, "_blank");

});






},3000)
 






 








