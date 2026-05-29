
const form =
document.getElementById("contactForm");

const successMessage =
document.getElementById("successMessage");

/* Form Submit */

form.addEventListener("submit",
async function(event){

    event.preventDefault();

    const name =
    document.getElementById("name").value;

    const email =
    document.getElementById("email").value;

    const message =
    document.getElementById("message").value;

    const response = await fetch("/submit",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            email,
            message
        })

    });

    const data =
    await response.json();

    successMessage.innerText =
    "✅ " + data.message;

    form.reset();

});

/* Smooth Scroll */

function scrollToForm(){

    document
    .getElementById("join")
    .scrollIntoView({
        behavior:"smooth"
    });

}

/* Image Slider */

```javascript
/* Activity Image Slider */

const sliderImage =
document.getElementById("sliderImage");

const images = [

    "images/activity1.jpg",

    "images/activity2.jpg",

    "images/activity3.jpg"

];

let currentIndex = 0;

setInterval(() => {

    sliderImage.style.opacity = 0;

    setTimeout(() => {

        currentIndex++;

        if(currentIndex >= images.length){

            currentIndex = 0;

        }

        sliderImage.src = images[currentIndex];

        sliderImage.style.opacity = 1;

    }, 500);

}, 3000);
```
