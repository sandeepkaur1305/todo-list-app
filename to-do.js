function addtask(){
    const taskinput=document.getElementById("inputtask");
    const tasktext=taskinput.value.trim();
    if (tasktext===''){
        alert("Please Enter a task!!");
        return;
    }
    const tasklist=document.getElementById("taskList");
    const listitem=document.createElement("li");
    const taskspan=document.createElement("span");
    taskspan.textContent=tasktext;
    const completebutton=document.createElement("button");
    
    completebutton.innerHTML = '✔'; 
    completebutton.onclick=()=>{
        taskspan.classList.toggle('completed');
    };
    const removebutton=document.createElement('button');
    removebutton.textContent='Remove';
    removebutton.className='remove-btn';
    removebutton.onclick=()=>{
        tasklist.removeChild(listitem);
    };
    listitem.appendChild(completebutton);
    listitem.appendChild(taskspan);
    listitem.appendChild(removebutton);
    tasklist.appendChild(listitem);
    taskinput.value = ''; 
}