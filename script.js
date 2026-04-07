// Store plans in an array
let plans = []

// Load saved plans when page opens
window.onload = function() {

    let savedPlans =
        localStorage.getItem("plans")

    if (savedPlans) {

        plans =
            JSON.parse(savedPlans)

        displayPlans()
    }
}

// Add a new plan
function addPlan() {

    let subject =
        document.getElementById("subject").value

    let time =
        document.getElementById("time").value

    if (subject === "" || time === "") {

        alert("Please enter subject and time")

        return
    }

    let plan = {
        subject: subject,
        time: time
    }

    plans.push(plan)

    savePlans()

    displayPlans()

    clearInputs()
}

// Display plans
function displayPlans() {

    let list =
        document.getElementById("planList")

    list.innerHTML = ""

    plans.forEach(function(plan, index) {

        let item =
            document.createElement("li")

        item.innerHTML =
            plan.subject +
            " - " +
            plan.time +
            " " +
            "<button onclick='deletePlan(" +
            index +
            ")'>Delete</button>"

        list.appendChild(item)
    })
}

// Delete plan
function deletePlan(index) {

    plans.splice(index, 1)

    savePlans()

    displayPlans()
}

// Save plans
function savePlans() {

    localStorage.setItem(
        "plans",
        JSON.stringify(plans)
    )
}

// Clear inputs
function clearInputs() {

    document.getElementById("subject").value = ""

    document.getElementById("time").value = ""
}