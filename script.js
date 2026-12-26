let expense = JSON.parse(localStorage.getItem("expense")) || []
const add = document.getElementById('add')
const list = document.getElementById('list')

const show = () => {
    localStorage.setItem("expense", JSON.stringify(expense))
    list.textContent = ""

    for (let i = 0; i < expense.length; i++) {
        const li = document.createElement('li')
        li.textContent = `${expense[i].name} - Rs ${expense[i].value}`

        const del = document.createElement('button')
        del.textContent = "delete"
        del.addEventListener("click", () => {
            expense.splice(i, 1)
            show()
        })

        li.appendChild(del)    
        list.appendChild(li)
    }

    const total = expense.reduce((sum, s) => sum + s.value, 0)
    document.getElementById('total').textContent = `Rs ${total}`
}

add.addEventListener("click", () => {
    const name = document.getElementById('name').value
    const value = Number(document.getElementById('amount').value)

    if (name === "" || value <= 0)
        return

    expense = [...expense, { name: name, value: value }]
    show()
})

const btn2 = document.getElementById('filter')
btn2.addEventListener("click", () => {
    const costly = expense.filter(v => v.value > 500)
    list.textContent = ""

    for (let i = 0; i < costly.length; i++) {
        const li = document.createElement('li')
        li.textContent = `${costly[i].name} - Rs ${costly[i].value}`
        list.appendChild(li)
    }
})

const btn3 = document.getElementById('dark')
btn3.addEventListener("click", () => {
    document.body.classList.toggle("dark")
})
show()