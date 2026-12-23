let ExpenseName = document.getElementById("expenseName");
let ExpenseNumber = document.getElementById("expenseNumber");
let ExpenseBtn = document.getElementById("ExpenseBtn");
let DisplayExpenses = document.getElementById("displayexpenses");
let Unorder = document.getElementById("unordered");
let ListP = document.getElementById("listp");
let category = document.getElementById("category");

let SearchInp = document.getElementById("Searchinp");
let SearchBtn = document.getElementById("searchbtn");

SearchInp.value = ""
ExpenseName.value = ""
ExpenseNumber.value = ""

let ExpenseNamevalue
let ExpenseNumbervalue

let totalv
let CategoryValue 
let totalcat



let ExpenseArray = []

let SearchValue
let matches

let highest

SearchBtn.addEventListener("click", function(){
    SearchValue = SearchInp.value.trim()
    console.log(SearchValue)
    CalcCategory()
    matches = ExpenseArray.filter(FindCategory)
    console.log(matches)
})

ExpenseBtn.addEventListener("click", function(){
    let ExpesneObj = {}
    if (ExpenseName.value.trim() != "" && ExpenseNumber.value.trim() != ""){
        ExpenseNamevalue = ExpenseName.value.trim()
        ExpenseNumbervalue = Number(ExpenseNumber.value.trim())

        CategoryValue = category.value
        console.log(CategoryValue)


        ExpesneObj.Name = ExpenseNamevalue
        ExpesneObj.Number = ExpenseNumbervalue
        ExpesneObj.Category  = CategoryValue

        ExpenseArray.push(ExpesneObj)

        console.log(ExpesneObj)
        console.log(ExpenseArray)

        DExpense(ExpesneObj.Name, ExpesneObj.Number)

        console.log(`Highest ${CheckHighest()}`)
        
        

      console.log(AddExpenses())

    } else{
        console.log("Error")
        return
    }

});

function DExpense(x, y){
   const CheckboxElement = document.createElement("input")
    CheckboxElement.type = "checkbox"
    const ListsElement = document.createElement("li")

     CheckboxElement.addEventListener("click", function(){
        if (CheckboxElement.checked){
            CheckboxElement.remove()
            ListsElement.remove()
            console.log(ExpenseArray)
        } else {
        }
    })


    ListsElement.textContent += (`Expense-Name: ${x} `)
    ListsElement.textContent += (`Expense-Price: ${y} `)
    ListsElement.textContent += (CategoryValue)
    
    ListsElement.appendChild(CheckboxElement)
    Unorder.appendChild(ListsElement)
}

function AddExpenses(){
    totalv = 0
    for(let i=0; i < ExpenseArray.length; i++){
       totalv += ExpenseArray[i].Number 
    } return totalv
}

function CalcCategory(){
    totalcat = 0
    for(let i=0; i < ExpenseArray.length; i++){
        if(ExpenseArray[i].Category == SearchValue){
           totalcat += ExpenseArray[i].Number 
           DisplayExpenses.textContent += totalcat
        }
    } return totalcat
}

function FindCategory(x){
    return x.Category == SearchValue
}

function CheckHighest(){
    highest = ExpenseArray[0].Number
    for(let i=0; i<ExpenseArray.length; i++){
        if (highest < ExpenseArray[i].Number){
            highest = ExpenseArray[i].Number

        } else {
        }

    } return highest
}
