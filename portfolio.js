function goToProjects() {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
}

function sendMsg() {
  let n = document.getElementById("msgName").value;
  let m = document.getElementById("msgText").value;

  if (n == "" || m == "") {
    alert("Please enter Name and Message");
    return;
  }

  document.getElementById("thanks").innerHTML = "Thank you " + n + "! Your message is received. I will reply soon 😊";
  document.getElementById("msgName").value = "";
  document.getElementById("msgText").value = "";
}