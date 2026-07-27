(function(){
  const STORAGE_KEY = "flow.tasks.v1";
  const listEl = document.getElementById("list");
  const input = document.getElementById("newTask");
  const addBtn = document.getElementById("addBtn");
  const tabs = document.querySelectorAll(".tab");
  const clearDoneBtn = document.getElementById("clearDone");
  const countActive = document.getElementById("countActive");
  const countDone = document.getElementById("countDone");
  const ringFg = document.getElementById("ringFg");
  const ringLabel = document.getElementById("ringLabel");
  const RING_CIRCUMFERENCE = 150.8;

  let tasks = [];
  let filter = "all";

  function load(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      tasks = raw ? JSON.parse(raw) : [];
    }catch(e){
      tasks = [];
    }
  }

  function save(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function uid(){
    return Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  }

  function addTask(text){
    const trimmed = text.trim();
    if(!trimmed) return;
    tasks.unshift({ id: uid(), text: trimmed, done:false, createdAt: Date.now() });
    save();
    render();
  }

  function deleteTask(id){
    tasks = tasks.filter(t => t.id !== id);
    save();
    render();
  }

  function toggleTask(id){
    const t = tasks.find(t => t.id === id);
    if(t){ t.done = !t.done; save(); render(); }
  }

  function editTask(id, newText){
    const t = tasks.find(t => t.id === id);
    if(!t) return;
    const trimmed = newText.trim();
    if(trimmed){
      t.text = trimmed;
    }else{
      deleteTask(id);
      return;
    }
    save();
    render();
  }

  function filteredTasks(){
    if(filter === "active") return tasks.filter(t => !t.done);
    if(filter === "done") return tasks.filter(t => t.done);
    return tasks;
  }

  function updateRing(){
    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;
    const pct = total === 0 ? 0 : Math.round((done/total) * 100);
    const offset = RING_CIRCUMFERENCE - (pct/100) * RING_CIRCUMFERENCE;
    ringFg.style.strokeDashoffset = offset;
    ringLabel.textContent = pct + "%";
  }

  function emptyMessage(){
    if(filter === "done") return { emoji:"🗂️", text:"Nothing completed yet." };
    if(filter === "active") return { emoji:"✅", text:"All caught up. Nice work!" };
    return { emoji:"📝", text:"No tasks yet. Add your first one above." };
  }

  function render(){
    listEl.innerHTML = "";
    const shown = filteredTasks();

    if(shown.length === 0){
      const msg = emptyMessage();
      const li = document.createElement("li");
      li.className = "empty-state";
      li.innerHTML = `<span class="emoji">${msg.emoji}</span><p>${msg.text}</p>`;
      listEl.appendChild(li);
    }

    shown.forEach(t => {
      const li = document.createElement("li");
      li.className = "task" + (t.done ? " done" : "");

      const box = document.createElement("div");
      box.className = "checkbox" + (t.done ? " checked" : "");
      box.setAttribute("role","checkbox");
      box.setAttribute("aria-checked", t.done ? "true" : "false");
      box.tabIndex = 0;
      box.addEventListener("click", () => toggleTask(t.id));
      box.addEventListener("keydown", (e) => {
        if(e.key === "Enter" || e.key === " "){ e.preventDefault(); toggleTask(t.id); }
      });

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = t.text;
      span.title = "Double-click to edit";
      span.addEventListener("dblclick", () => {
        span.contentEditable = "true";
        span.focus();
        document.execCommand("selectAll", false, null);
      });
      span.addEventListener("blur", () => {
        span.contentEditable = "false";
        editTask(t.id, span.textContent);
      });
      span.addEventListener("keydown", (e) => {
        if(e.key === "Enter"){ e.preventDefault(); span.blur(); }
        if(e.key === "Escape"){ span.textContent = t.text; span.blur(); }
      });

      const actions = document.createElement("div");
      actions.className = "task-actions";

      const editBtn = document.createElement("button");
      editBtn.className = "icon-btn";
      editBtn.title = "Edit";
      editBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M14.5 3.5L16.5 5.5L6.5 15.5L4 16L4.5 13.5L14.5 3.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
      editBtn.addEventListener("click", () => {
        span.contentEditable = "true";
        span.focus();
        document.execCommand("selectAll", false, null);
      });

      const delBtn = document.createElement("button");
      delBtn.className = "icon-btn delete";
      delBtn.title = "Delete";
      delBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M4 6H16M8 6V4.5C8 4 8.4 3.5 9 3.5H11C11.6 3.5 12 4 12 4.5V6M14.5 6L14 16C14 16.6 13.5 17 13 17H7C6.5 17 6 16.6 6 16L5.5 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      delBtn.addEventListener("click", () => deleteTask(t.id));

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);

      li.appendChild(box);
      li.appendChild(span);
      li.appendChild(actions);
      listEl.appendChild(li);
    });

    countActive.textContent = tasks.filter(t => !t.done).length;
    countDone.textContent = tasks.filter(t => t.done).length;
    updateRing();
  }

  addBtn.addEventListener("click", () => {
    addTask(input.value);
    input.value = "";
    input.focus();
  });
  input.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
      addTask(input.value);
      input.value = "";
    }
  });

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      filter = tab.dataset.filter;
      render();
    });
  });

  clearDoneBtn.addEventListener("click", () => {
    tasks = tasks.filter(t => !t.done);
    save();
    render();
  });

  load();
  render();
})();