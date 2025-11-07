const boards = document.querySelectorAll('.board')
let items = document.querySelectorAll('.items');
const btn = document.querySelector('.btn');
const add_task = document.getElementById('add-task');
const allBoard = document.querySelector('.allBoards');
const addBtn = document.querySelector('.AddBtn');
const modal = document.getElementById('modal');
const createBtn = document.querySelector('.create-btn');


function attackEvent(target){

    target.addEventListener('dragstart' , () => {
        target.classList.add('flying');
    })
    
    target.addEventListener('dragend' , () => {
        target.classList.remove('flying');
    })
}


function allitems(items){
    items.forEach((board) => {

    board.addEventListener('dragover' , () => {
    const flying = document.querySelector('.flying');
    board.appendChild(flying);
    })
})
}


btn.addEventListener('click' , () => {
    let input = prompt("Enter your task");

    if(!input) return;

    let remBtn = document.createElement('div');
    remBtn.classList.add('removeBtn');

    let task_date = document.createElement('div');
    task_date.classList.add('task_date')
    let currentdate = new Date();

    task_date.innerHTML = `${currentdate.getDay()}-${currentdate.getMonth()}-${currentdate.getFullYear()}`
    remBtn.innerHTML = 'X';
    
    let p = document.createElement('div');
    p.classList.add('item');
    p.setAttribute('draggable' , true)
    p.innerText = input;
    attackEvent(p);

    add_task.appendChild(p);
    p.appendChild(remBtn);
    p.appendChild(task_date);
    

    remBtn.addEventListener('click' , () => {
        p.remove()
    })
})


allitems(items);


addBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

createBtn.addEventListener('click', () => {
    let id = document.getElementById('boxId').value;
    let title = document.getElementById('boxTitle').value;

    let div = document.createElement('div');
    let h2 = document.createElement('h2');
    div.classList.add('board');
    div.id = id.toLowerCase();
    h2.innerHTML = title;
    h2.classList.add('board-heading')

    let div1 = document.createElement('div');
    div1.classList.add('items');

    allBoard.appendChild(div);
    div.append(h2);
    div.append(div1);

    modal.style.display = 'none';

    document.getElementById('boxId').value = "";
    document.getElementById('boxTitle').value = "";
    items = document.querySelectorAll('.items');
    allitems(items);
});

