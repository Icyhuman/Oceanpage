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

const tours = ["none","Coastal wandering","Whale watching","Sailing day","Explore the depths"];
const tourprices = [0,300,550,375,450];

const form=document.querySelector("form")
form.addEventListener('input', () => {
    validateForm()
        });
validateForm()
function validateForm(){
    resettext()
    //regex for email validation, from w3schools
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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
    }
    else if(tour.value==0){
        issues.textContent="No tour selected yet"
        validForm=false
    }else if(date.value==""){
        issues.textContent="No date given"
        validForm=false
    }
    else if(new Date() > new Date(date.value)){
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
    submit.disabled=true
    issues.innerHTML="&nbsp;" //Needed so the space works.
    seltour.textContent="Selected tour: "+tours[parseInt(tour.value)]
    people.textContent="0 people"
    price.textContent="Total price: 0kr"
}
const popup=document.querySelector("#bookingConfirm")
const popupbtn=document.querySelector("#popupclose")
popupbtn.addEventListener("click", ()=>{popup.close()})
submit.addEventListener("click", ()=>{
    popup.showModal()
resettext()
form.reset()})