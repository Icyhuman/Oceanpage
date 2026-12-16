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
    //regex for email validation, from w3schools
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    console.log(pattern.test(email.value))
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
    }
    else if(amount.value<=0){
        issues.textContent="Number of people must be greater than 0"
        validForm=false
    }
    else{issues.textContent=""}
}