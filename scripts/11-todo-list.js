const todoList=[{
    name:'eat' ,
    date:'2023-11-02'
},{
    name:'dance',
    date:'2022-12-14'}];

renderTodoList();

function renderTodoList(){

    let todoListHTML='';

    for(let i=0;i<todoList.length;i++){
        const todoObject=todoList[i];
        /*const name=todoObject.name;
        const date=todoObject.date;*/
        const {name, date}=todoObject;
        const html=`<p>${todo} <button onclick="
        todoList.splice(${i},1);
        renderTodoList();
        " class="delete-todo-button">Delete</button></p>`;
        todoListHTML+=html;
    }

    console.log(todoListHTML);

    document.querySelector('.js-todo-list').innerHTML=todoListHTML;
}
function addTodo(){

    const inputElement = document.querySelector('.js-name-input');
    const name = inputElement.value;

    todoList.push(name);
    console.log(todoList);

    inputElement.value='';
    renderTodoList();

}