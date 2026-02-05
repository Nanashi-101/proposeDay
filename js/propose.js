playProposalMusic();

const proposal = document.getElementById("proposal");
const buttons = document.querySelectorAll(".yes-btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    startSequence();
  });
});

function startSequence() {
  // 1️⃣ Hide proposal completely
  proposal.classList.add("hide");

  // 2️⃣ Drop curtain
  setTimeout(() => {
    document.body.classList.add("cover");
  }, 600);

  // 3️⃣ Open curtain + show final
  setTimeout(() => {
    document.body.classList.add("open");
  }, 2200);
}
