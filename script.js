// select dom Elements

const input =document.getElementById('todo-input');
const addBtn=document.getElementById('add-btn');
const list = document.getElementById('todo-list');

// try to load Saved todos from localStorage

const saved=localStorage.getItem('todos');
const todos=saved ? JSON.parse(saved):[];


function saveTodos(){
    // save current todos array to localstorage 
    localStorage.setItem('todos',JSON.stringify(todos));


}


// create a dom node for todo object and append it to the list

function createTodoNode(todo,index){
    const li = document.createElement('li');
    // checkbox to toogle completion
    const checkbox = document.createElement('input');
    checkbox.type='checkbox';
    checkbox.checked=!!todo.completed;
    checkbox.addEventListener("change",()=>{
        todo.completed=checkbox.checked;
         textSpan.style.textDecoration= todo.completed ?'line-through': "";

        // saving 
        saveTodos();
    });


        // Text of the todo
        const textSpan=document.createElement("span");
        textSpan.textContent=todo.text;
        textSpan.style.margin='0 8px';
        if(todo.completed){
            textSpan.style.textDecoration='line-through';
        }
        // Add double click event lsitener to edidt todo
        textSpan.addEventListener("dblclick",()=>{
            const newText = prompt("Edit note",todo.text);
            if(newText!==null){
                todo.text=newText.trim();
                textSpan.textContent=todo.text;
                saveTodos();
            }

        })
        //delete  todo button 
const delbtn = document.createElement('button');
delbtn.textContent='delete';
delbtn.addEventListener("click",()=>{
    todos.splice(index,1);
    render();
    saveTodos();
})

li.appendChild(checkbox);
li.appendChild(textSpan);
li.appendChild(delbtn);
return li;  








    }

    















// render the Whole list to todos array 
function render(){
list.innerHTML=''; // clear existing list



// Recreate each items
todos.forEach((todo,index)=>{
    const node = createTodoNode(todo,index);
    list.appendChild(node);
})
}

function addToDo(){
    const text=input.value.trim();
    if(!text)
    {
        return
    }

    // push a new todo object 
    todos.push({text,completed:false});
    input.value='';
    render();
    saveTodos();
}


addBtn.addEventListener("click",addToDo);
render();
