let backStack = [];
let forwardStack = [];
let currentPage = null;

function visitPage() {
  let url = document.getElementById("url").value;
  if (!url) return;

  if (currentPage !== null) {
    backStack.push(currentPage);
  }

  currentPage = url;
  forwardStack = [];

  updateUI();
}

function goBack() {
    if (backStack.length === 0)
        return;

  forwardStack.push(currentPage);
  currentPage = backStack.pop();

  updateUI();
}

function goForward() {
    if (forwardStack.length === 0)
        return;

  backStack.push(currentPage);
  currentPage = forwardStack.pop();

  updateUI();
}

function updateUI() {
  document.getElementById("current").innerText = currentPage;

  let backList = document.getElementById("backStack");
  let forwardList = document.getElementById("forwardStack");

  backList.innerHTML = "";
  forwardList.innerHTML = "";

  backStack.forEach((item) => {
    let li = document.createElement("li");
    li.innerText = item;
    backList.appendChild(li);
  });

  forwardStack.forEach((item) => {
    let li = document.createElement("li");
    li.innerText = item;
    forwardList.appendChild(li);
  });
}
