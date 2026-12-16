const namef=document.querySelector("#namefield")
const email=document.querySelector("#email")
const date=document.querySelector("#date")
const tour=document.querySelector("#tourtype")
const amount=document.querySelector("#amount")
const submit=document.querySelector("#submit")
const seltour=document.querySelector("#seltour")
const people=document.querySelector("#people")
const issues=document.querySelector("#issues")
const price=document.querySelector("#pricetotal")

const tours = ["Coastal wandering","Whale watching","Sailing day","Explore the depths"];
const tourprices = [300,550,375,450];
namef.addEventListener('input', () => {
    console.log(namef.value)
            if(namef.value==="Bertha Smith"){
                issues.textContent="No Bertha, you are banned after what you did last time"
            }
        });
const form=document.querySelector("form")
form.addEventListener('input', () => {
    validateForm()
        });

function validateForm(){
    resettext()
    //regex for email validation, from w3schools
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    console.log(tour.value)
    let validForm=true
    if(namef.value==="Bertha Smith"){
        issues.textContent="No Bertha, you are banned after what you did last time"
        validForm=false
    }else if(namef.value==""){
        issues.textContent="No name provided"
        validForm=false
    }else if(!pattern.test(email.value)){
        issues.textContent="Invalid E-mail"
        validForm=false
    }else if(new Date() > new Date(date.value)){
        issues.textContent="Booking must be in the future"
        validForm=false
    }else if(tour.value==550 && new Date(date.value).getDay()==0){
        issues.textContent="The whales are sleepy on Sundays and should not be disturbed"
        validForm=false
    }
    else if(amount.value<=0){
        issues.textContent="Number of people must be greater than 0"
        validForm=false
    }
    else{issues.textContent=""}
    if(!validForm){submit.disabled=true}
    else{submit.disabled=false}

    seltour.textContent="Selected tour: "+tours[parseInt(tour.value)]
    if(amount.value>0){
        people.textContent=amount.value+" people"
        let cost=parseInt(amount.value)*tourprices[parseInt(tour.value)]
        price.textContent="Total price: "+cost+"kr"
    }
}
function resettext(){
    issues.textContent=""
    seltour.textContent="Selected tour: none"
    people.textContent="0 people"
    price.textContent="Total price: 0kr"
}