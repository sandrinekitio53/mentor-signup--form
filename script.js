document.getElementById("Myform").addEventListener("submit", (e) => {
    e.preventDefault();
    const fname = document.getElementById('fname').value;
    const lname = document.getElementById("lname").value;
    const emailadd = document.getElementById('emailadd').value;
    const pass = document.getElementById("pass").value;
    const ferror = document.getElementById("ferror");
    const lerror = document.getElementById("lerror");
    const emailError = document.getElementById('Eerror');
    const perror = document.getElementById("perror");
    const inputBorder = document.querySelectorAll("input");
    const fimg = document.getElementById('fname').closest(".inputContainer");
    const limg = document.getElementById('lname').closest(".inputContainer");
    const eimg = document.getElementById('emailadd').closest(".inputContainer");
    const pimg = document.getElementById('pass').closest(".inputContainer");



    let formIsValid = true;

    if(fname === '' ) {
       ferror.textContent = `First Name cannot be empty`;
        document.getElementById('fname').style.borderColor = `hsl(0, 100%, 74%) `;
       const Fimg = fimg.querySelector(".erroricon");
       if(Fimg){
        Fimg.style.display = 'inline-block'
       }
       
       formIsValid = false;
    }
    if(lname === '' ) {
       lerror.textContent = `Last Name cannot be empty`;
        document.getElementById('lname').style.borderColor = `hsl(0, 100%, 74%) `;
       const Limg = limg.querySelector(".erroricon");
       if(Limg){
        Limg.style.display = 'inline-block'
       }
       formIsValid = false;
    }

     const emailRegex = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]");
     if(emailadd === ''){
        emailError.textContent = `Doesnot look like an email`;
         document.getElementById('emailadd').style.borderColor = `hsl(0, 100%, 74%) `;
        const Eimg = eimg.querySelector(".erroricon");
       if(Eimg){
        Eimg.style.display = 'inline-block'
       }
        formIsValid = false;
     }
     else{
        if(!emailRegex.test(emailadd)) {
       emailError.textContent = `Looks like this isnt an email`;
        document.getElementById('emailadd').style.borderColor = `hsl(0, 100%, 74%) `;
       formIsValid = false;
      }
     }
    
    if(pass === '' ) {
       perror.textContent = `Password cannot be empty`;
        document.getElementById('pass').style.borderColor = `hsl(0, 100%, 74%) `;
       const Pimg = pimg.querySelector(".erroricon");
       if(Pimg){
        Pimg.style.display = 'inline-block'
       }
       formIsValid = false
    }

    if(!formIsValid){
        return false;
    }else{
        alert(`Form Submitted succesfully`)
        return true;
    }
})