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
date.addEventListener('input', () => {
    console.log(new Date(date.value).getDay())
            if(namef.value==="Bertha Smith"){
                issues.textContent="No Bertha, you are banned after what you did last time"
            }
        });