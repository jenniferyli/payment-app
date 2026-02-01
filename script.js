const submitBtn = document.getElementById("submit");
submitBtn.addEventListener("click", handleFormSubmit);

function handleFormSubmit(event){
    event.preventDefault();                 // self explanatory~^~
    window.alert("thanks for submitting!");~
}

// q: what does event do
// why no () in addeventlistener