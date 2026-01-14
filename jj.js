let list = document.getElementById('task_list')
console.log(list)

function changeText(){
    let input = document.getElementById('task')
    let value = input.value

    const item = document.createElement('li')
    item.innerText = value

    list.appendChild(item)
    input.value = ""
}