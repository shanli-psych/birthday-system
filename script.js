function saveMessage(){

  const sender = document.getElementById("sender").value;
  const message = document.getElementById("message").value;
  const imageInput = document.getElementById("imageInput");

  const file = imageInput.files[0];

  if(!file){
    alert("Please upload an image.");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(){

    const imageData = reader.result;

    const newMessage = {
      sender: sender,
      message: message,
      image: imageData
    };

    let messages = JSON.parse(localStorage.getItem("birthdayMessages")) || [];

    messages.push(newMessage);

    localStorage.setItem("birthdayMessages", JSON.stringify(messages));

    alert("Message Saved!");

    document.getElementById("sender").value = "";
    document.getElementById("message").value = "";
    document.getElementById("imageInput").value = "";
  };

  reader.readAsDataURL(file);
}

function displayMessages(){

  const container = document.getElementById("messageContainer");

  if(!container) return;

  const messages = JSON.parse(localStorage.getItem("birthdayMessages")) || [];

  messages.forEach(msg => {

    container.innerHTML += `
      <div class="card">
        <img src="${msg.image}">
        <h2>${msg.sender}</h2>
        <p>${msg.message}</p>
      </div>
    `;
  });
}

displayMessages();