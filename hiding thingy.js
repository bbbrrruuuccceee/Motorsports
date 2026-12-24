function hide() {
  document.getElementById("page-wrapper").style.display = "none";
  document.querySelector("button[onclick='show()']").style.display =
    "inline-block";
}

function show() {
  document.getElementById("page-wrapper").style.display = "block";
  document.querySelector("button[onclick='show()']").style.display = "none";
}
