function generateAI() {
    let location = document.getElementById("location").value;

    if (location === "") {
        alert("Please enter a location");
        return;
    }

    let description = "I had an amazing trip to " + location + 
    ". It was a wonderful experience filled with beautiful sights, great food, and unforgettable memories.";

    document.getElementById("output").value = description;
}