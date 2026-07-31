 // SELECT ELEMENTS

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const searchInput = document.getElementById("searchInput");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");

const filterButtons = document.querySelectorAll(".filter");

const themeToggle = document.getElementById("themeToggle");

const editModal = document.getElementById("editModal");

const editTaskInput = document.getElementById("editTaskInput");

const saveEdit = document.getElementById("saveEdit");

const cancelEdit = document.getElementById("cancelEdit");

let editingTaskId = null;



        // APP VARIABLES


let tasks = [];

let currentFilter = "all";


        // LOAD TASKS


window.addEventListener("DOMContentLoaded",()=>{

    const savedTasks =
    localStorage.getItem("devxTasks");

    if(savedTasks){

        tasks = JSON.parse(savedTasks);

    }

    renderTasks();

});



        // SAVE TASKS


function saveTasks(){

    localStorage.setItem(
        "devxTasks",
        JSON.stringify(tasks)
    );

}




        // ADD TASK


function addTask(){

    const text = taskInput.value.trim();

    if(text==="") return;

    const task = {

        id: Date.now(),

        text,

        completed:false,

        date:new Date().toLocaleString()

    };

    tasks.unshift(task);

    taskInput.value="";

    saveTasks();

    renderTasks();

}



        // BUTTON EVENTS


addTaskBtn.addEventListener("click",addTask);

taskInput.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        addTask();

    }

});




        // RENDER TASKS


function renderTasks(){

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        const search = searchInput.value
            .toLowerCase()
            .trim();

        const matchesSearch =
            task.text.toLowerCase().includes(search);

        if(currentFilter === "active"){

            return !task.completed && matchesSearch;

        }

        if(currentFilter === "completed"){

            return task.completed && matchesSearch;

        }

        return matchesSearch;

    });

    if(filteredTasks.length === 0){

        taskList.innerHTML = `
            <div class="empty">
                <i class="fas fa-clipboard-list"></i>
                <h3>No Tasks Found</h3>
                <p>Add a task to get started.</p>
            </div>
        `;

        updateStats();

        return;

    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = task.completed
            ? "task completed"
            : "task";

        li.innerHTML = `

        <div class="task-info">

            <span class="task-text">
                ${task.text}
            </span>

            <small class="task-date">
                ${task.date}
            </small>

        </div>

        <div class="task-actions">

            <button class="complete">

                <i class="fas fa-check"></i>

            </button>

            <button class="edit">

                <i class="fas fa-pen"></i>

            </button>

            <button class="delete">

                <i class="fas fa-trash"></i>

            </button>

        </div>

        `;

        li.querySelector(".complete")
        .addEventListener("click",()=>{

            toggleTask(task.id);

        });

        li.querySelector(".edit")
        .addEventListener("click",()=>{

            editTask(task.id);

        });

        li.querySelector(".delete")
        .addEventListener("click",()=>{

            deleteTask(task.id);

        });

        taskList.appendChild(li);

    });

    updateStats();

}



        // COMPLETE TASK


function toggleTask(id){

    tasks = tasks.map(task=>{

        if(task.id===id){

            task.completed = !task.completed;

        }

        return task;

    });

    saveTasks();

    renderTasks();

}




        // DELETE TASK


function deleteTask(id){

    tasks = tasks.filter(task=>task.id!==id);

    saveTasks();

    renderTasks();

}




        // EDIT TASK


function editTask(id){

    const task = tasks.find(task => task.id === id);

    editingTaskId = id;

    editTaskInput.value = task.text;

    editModal.classList.add("show");

    editTaskInput.focus();

}

saveEdit.addEventListener("click", () => {

    const newText = editTaskInput.value.trim();

    if(newText === "") return;

    tasks = tasks.map(task => {

        if(task.id === editingTaskId){

            task.text = newText;

        }

        return task;

    });

    saveTasks();

    renderTasks();

    editModal.classList.remove("show");

});

cancelEdit.addEventListener("click", () => {

    editModal.classList.remove("show");

});

window.addEventListener("click", (e) => {

    if(e.target === editModal){

        editModal.classList.remove("show");

    }

});


editTaskInput.addEventListener("keydown", (e) => {

    if(e.key === "Enter"){

        saveEdit.click();

    }

});


        // UPDATE STATS


function updateStats(){

    const completed =
        tasks.filter(task=>task.completed).length;

    const active =
        tasks.length-completed;

    totalTasks.textContent = tasks.length;

    activeTasks.textContent = active;

    completedTasks.textContent = completed;

    taskCount.textContent =
        `${tasks.length} Task${tasks.length!==1?"s":""}`;

}



                // SEARCH TASKS


searchInput.addEventListener("input", () => {

    renderTasks();

});



                // FILTER TASKS


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});



            // CLEAR COMPLETED TASKS


clearCompleted.addEventListener("click", () => {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    renderTasks();

});



                // DARK MODE


const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark");

    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

    }else{

        localStorage.setItem("theme","light");

        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';

    }

});



                // AUTO FOCUS

taskInput.focus();