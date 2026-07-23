const inputbox=document.getElementById("input")
const addTask=document.getElementById("button")
const list=document.getElementById("ul")

let Todo=[]

function addTodo(){
    const task=inputbox.value
    Todo.push(task)

    renderTodo()

}

function createTodo(item,index){
    const li=document.createElement("li")

    li.innerText=item

    const deleteBtn=document.createElement("button")
    deleteBtn.innerText='Delete'

    li.appendChild(deleteBtn)

    deleteBtn.addEventListener("click",()=>{
        deleteList(index)
    })





    li.appendChild(deleteBtn)
    return li;
}

function deleteList(index){
    Todo.splice(index,1)

    renderTodo()
}
function renderTodo(){
    list.innerText=" "
    todo.forEach((item,index)=>{
        const li=createTodo(item)

        list.appendChild(li)
    })
}
addTask.addEventListener("click",addTodo)