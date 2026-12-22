let ExpenseName = document.getElementById("expenseName");
let ExpenseNumber = document.getElementById("expenseNumber");
let ExpenseBtn = document.getElementById("ExpenseBtn");
let DisplayExpenses = document.getElementById("displayexpenses")

ExpenseName.value = ""
ExpenseNumber.value = ""

let ExpenseNamevalue
let ExpenseNumbervalue

let totalv



let ExpenseArray = []

ExpenseBtn.addEventListener("click", function(){
    let ExpesneObj = {}
    if (ExpenseName.value.trim() != "" && ExpenseNumber.value.trim() != ""){
        ExpenseNamevalue = ExpenseName.value.trim()
        ExpenseNumbervalue = Number(ExpenseNumber.value.trim())

        console.log(ExpenseNamevalue)
        console.log(ExpenseNumbervalue)

        ExpesneObj.Name = ExpenseNamevalue
        ExpesneObj.Number = ExpenseNumbervalue

        ExpenseArray.push(ExpesneObj)

        console.log(ExpesneObj)
        console.log(ExpenseArray)

        DExpense(ExpesneObj.Name, ExpesneObj.Number)


      console.log(AddExpenses())

    } else{
        console.log("Error")
        return
    }

});

function DExpense(x, y){
    DisplayExpenses.textContent += (`|Expense-Name: ${x} `)
    DisplayExpenses.textContent += (`|Expense-Price: ${y} |`)

}

function AddExpenses(){
    totalv = 0
    for(let i=0; i < ExpenseArray.length; i++){
       totalv += ExpenseArray[i].Number 
    }return totalv
}