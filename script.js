// Load plans when page opens
window.onload = function() {
    loadPlans();
}

// Load plans from localStorage
function loadPlans() {
    const plans = JSON.parse(localStorage.getItem('studyPlans')) || [];
    displayPlans(plans);
}

// Add a new plan
function addPlan() {
    const subject = document.getElementById("subject").value;
    const time = document.getElementById("time").value;

    if (subject === "" || time === "") {
        alert("Please enter subject and time");
        return;
    }

    const plans = JSON.parse(localStorage.getItem('studyPlans')) || [];
    const newPlan = {
        id: Date.now(),
        subject: subject,
        time: time,
        created_at: new Date().toISOString()
    };
    
    plans.unshift(newPlan);
    localStorage.setItem('studyPlans', JSON.stringify(plans));
    
    clearInputs();
    loadPlans();
}

// Display plans
function displayPlans(plans) {
    const list = document.getElementById("planList");
    list.innerHTML = "";

    plans.slice(0, 5).forEach(function(plan) {
        const item = document.createElement("li");
        item.innerHTML = `${plan.subject} - ${plan.time} <button onclick='deletePlan(${plan.id})'>Delete</button>`;
        list.appendChild(item);
    });
}

// Delete plan
function deletePlan(id) {
    let plans = JSON.parse(localStorage.getItem('studyPlans')) || [];
    plans = plans.filter(plan => plan.id !== id);
    localStorage.setItem('studyPlans', JSON.stringify(plans));
    loadPlans();
}

// Clear inputs
function clearInputs() {
    document.getElementById("subject").value = "";
    document.getElementById("time").value = "";
}

// Function to navigate to view plans page
function viewPlans() {
    window.location.href = 'view-plans.html';
}

// Function to navigate to statistics page
function viewStatistics() {
    window.location.href = 'statistics.html';
}
