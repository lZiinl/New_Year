// 화면 요소 ---------------------------------------------------------------
const noteDialog = document.getElementById("note");
const letter = document.getElementById("letter");
const openButton = document.getElementById("open");
const closeButton = document.getElementById("close");

// letter.js의 이름은 첫 화면에, 본문은 편지지에 표시한다.
document.getElementById("sender").textContent = sender;
document.getElementById("message").textContent = message;

// 편지 열기와 닫기 -------------------------------------------------------
function openLetter() {
  noteDialog.showModal();
  // 긴 편지를 중간에 닫았더라도 다시 열면 처음부터 읽을 수 있게 한다.
  letter.scrollTop = 0;
}

function closeLetter() {
  noteDialog.close();
}

function closeOnBackdropClick(event) {
  // 편지지 여백과 바깥 배경을 눌렀을 때 모두 dialog가 클릭 대상으로 잡힌다.
  // 본문이나 여백을 눌렀을 때는 그대로 두고, 테두리 바깥에서만 닫는다.
  if (event.target !== noteDialog) return;

  const bounds = noteDialog.getBoundingClientRect();
  const outsideWidth = event.clientX < bounds.left || event.clientX > bounds.right;
  const outsideHeight = event.clientY < bounds.top || event.clientY > bounds.bottom;

  if (outsideWidth || outsideHeight) {
    closeLetter();
  }
}

// Esc 키로 닫는 동작은 브라우저의 기본 dialog 기능을 사용한다.
openButton.addEventListener("click", openLetter);
closeButton.addEventListener("click", closeLetter);
noteDialog.addEventListener("click", closeOnBackdropClick);
