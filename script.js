
const handleSubmit =(event)=>{
    event.preventDefault();
    const alert = document.querySelector("#alert");
    const myform = event.target;
    const formData = new FormData(myform);
    const handleAlert = (s,t)=>{
        if (t) {
            alert.classList.add("alert-success");
        }else{
            alert.classList.add("alert-danger");
        }
        alert.innerHTML=s;
        alert.classList.remove("d-none");

        setTimeout(()=>{
            alert.classList.add("d-none");
            alert.classList.remove("alert-success");
            alert.classList.remove("alert-danger");
        },3000);
    };
    const messageData=Object.fromEntries(formData);
    if(messageData.message.length<10){
        handleAlert("Message less than 10 characters", false)
        return;
    }
    const mpattern= /^(\+\d{1,3}\s?)?1?\-?\.?\s?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/
    if(!mpattern.test(messageData.phone)){
        handleAlert("Invalid Phone Number", false)
        return;
    }

    const url=".netlify/functions/sendMail";
    const options={
     method: "POST",
     headers:{
        "Content-Type":"application/json",
     },
     body: JSON.stringify(messageData),   
    };
    fetch(url,options)
    .then(response=>response.json())
    .then(data=>{
        if(data.status==="Success"){
            handleAlert(data.message,true);
            document.querySelector('#contact-f').requestFullscreen();
        } else{
            handleAlert(data.message,false);
        }
    })
    .catch(error=>handleAlert(error.message||"An error occurred.Please try again.",false));
   };
   document.querySelector("form")
   .addEventListener("submit",handleSubmit);==$0