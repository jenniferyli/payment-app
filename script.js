const submitBtn = document.getElementById("submit");
submitBtn.addEventListener("click", handleFormSubmit);

function handleFormSubmit(event){
    event.preventDefault();                 // self explanatory~^~
    window.alert("thanks for submitting!");

    const month = document.getElementById("month").value;
    const year = document.getElementById("year").value;

    if (new Date() > new Date (year, month - 1)){     // becuase js is 0-indexed
        window.alert("expired");
        return
    }

    const cvv = document.getElementById("cvv").value;
    if (!/^[0-9]{3,4}$/.test(cvv)) {
        window.alert("Invalid CVV. It must be 3 or 4 digits!");
        return;
    }

    const cnumber = document.getElementById(("cnumber")).value;
    if (!isValid(cnumber)){
        window.alert("invalid card num");
        return;

    }


    window.alert("thanks!");
}

function isValid(cnumber){
    return true;
}

// q: what does event do
// why no () in addeventlistener