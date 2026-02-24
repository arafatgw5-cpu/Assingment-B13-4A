const totalElement= document.getElementById('totalCount')
const interviewCountElement= document.getElementById('interviewCount')
const rejectedCountElement= document.getElementById('rejectedCount')
console.log(totalElement,interviewCountElement,rejectedCountElement)

const jobCountElement= document.getElementById("jobCount")
console.log(jobCountElement.innerText);

let currentTab = "all"

const tabBtns= document.querySelectorAll('.tab-btn');
console.log(tabBtns.length);

tabBtns.forEach(btn => {
    console.log(btn.getAttribute("data-tab"))
    
});
function switchTab(Tab){
    currentTab=Tab;
    console.log(Tab)
};
const emptyState = document.getElementById("emptyState");
console.log(emptyState);
emptyState.classList.remove("hidden")
document.getElementById("emptyIcon").innerHTML =
    '<img src="jobs.png" class="mx-auto w-24">';
document.getElementById("emptyTitle").textContent = "No jobs available"
document.getElementById("emptySub").textContent = "Check back soon for new job opportunities"
console.log("show")
emptyState.classList.add("hidden");
const card = document.getElementById("job-1")
console.log("card");
const badge= card.querySelector(".status-badge");
const interviewBtn =card.querySelector(".btn-interview");
const rejectedBtn =card.querySelector(".btn-rejected");
console.log(badge,interviewBtn,rejectedBtn);


function setStatus (id,status){
    const job= document.getElementById("job-"+id);
    const badge = job.querySelector("status-badge");
    const interviewBtn=job.querySelector(".btn-interviewBtn");
    const rejectBtn=job.querySelector(".btn-rejected")
};
    interviewBtn.className = "btn-interview px-3 py-1 border rounded transition-all duration-200 btn btn-dash btn-primary";
    rejectedBtn.className = "btn-rejected px-3 py-1 border rounded transition-all duration-200 btn btn-dash btn-error";