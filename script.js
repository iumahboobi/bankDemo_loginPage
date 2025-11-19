'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
    owner: 'Jonas Schmedtmann',
    movements: [
        { amount: 200, date: '2025-11-09T21:31:17.178Z' },
        { amount: 450, date: '2025-11-03T07:42:02.383Z' },
        { amount: -400, date: '2024-01-28T09:15:04.904Z' },
        { amount: 3000, date: '2024-04-01T10:17:24.185Z' },
        { amount: -650, date: '2023-07-26T17:01:17.194Z' },
        { amount: -130, date: '2023-07-28T23:36:17.929Z' },
        { amount: 70, date: '2022-08-01T10:51:36.790Z' },
    ],
    interestRate: 1.2, // %
    pin: 1111,
    currency: 'EUR',
    locale: 'de-DE'
};

const account2 = {
    owner: 'Jessica Davis',

    movements: [
        { amount: 5000, date: '2025-11-09T13:15:33.035Z' },
        { amount: 3400, date: '2025-11-03T09:48:16.867Z' },
        { amount: -150, date: '2024-12-25T06:04:23.907Z' },
        { amount: -790, date: '2024-02-05T16:33:06.386Z' },
        { amount: -3210, date: '2023-04-10T14:43:26.374Z' },
        { amount: -1000, date: '2023-07-28T23:36:17.929Z' },
        { amount: 8500, date: '2022-06-25T18:49:59.371Z' },
        { amount: -30, date: '2021-07-26T12:01:20.894Z' },

    ],
    interestRate: 1.5,
    pin: 2222,
    currency: 'USD',
    locale: 'en-US',
};

const account3 = {
    owner: 'Steven Thomas Williams',
    movements: [
        { amount: 200, date: "2025-11-03T10:24:00.000Z" },
        { amount: -200, date: "2025-01-10T14:11:00.000Z" },
        { amount: 340, date: "2025-01-15T09:05:00.000Z" },
        { amount: -300, date: "2025-01-20T16:42:00.000Z" },
        { amount: -20, date: "2025-01-22T18:10:00.000Z" },
        { amount: 50, date: "2025-01-25T07:30:00.000Z" },
        { amount: 400, date: "2025-01-28T13:59:00.000Z" },
        { amount: -460, date: "2025-02-02T12:17:00.000Z" }
    ],

    interestRate: 0.7,
    pin: 3333,
    currency: 'SYP',
    locale: 'ar-SY',
};

const account4 = {
    owner: 'Sarah Smith',
    movements: [
        { amount: 430, date: "2025-01-05T09:12:00.000Z" },
        { amount: 1000, date: "2025-01-11T15:33:00.000Z" },
        { amount: 700, date: "2025-01-18T08:45:00.000Z" },
        { amount: 50, date: "2025-01-21T13:04:00.000Z" },
        { amount: 90, date: "2025-01-29T10:58:00.000Z" }
    ],
    interestRate: 1,
    pin: 4444,
    currency: 'AFN',
    locale: 'fa-AF',
};

const accounts = [account1, account2, account3, account4];


// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');
const containerModal = document.querySelector('.modal')

const btnLogin = document.querySelector('.login__btn');
const btnLogout = document.querySelector('.logout__btn');
const btnInstruction = document.querySelector('.instruction__btn')
const btnInstructionClose = document.querySelector('.instruction__modal-close')
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');




/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
    ['USD', 'United States dollar'],
    ['EUR', 'Euro'],
    ['GBP', 'Pound sterling'],
]);



/////////////////////////////////////////////////
/**
//Helper functions

//10. Labeling dates
//2025-01-05T09:12:00.000Z
const showDate = (dateStr = new Date(), locale = currentUser.locale) => {

    const date = new Date(dateStr);
    const calcDaysPassed = (date1, date2) => Math.round(Math.abs((date2 - date1) / (1000 * 60 * 60 * 24)))
    const daysPassed = calcDaysPassed(new Date(), date)

    if (daysPassed === 0) return "Today"
    if (daysPassed === 1) return "Yesterday"
    if (daysPassed < 7) return `${daysPassed} days ago`;
    if (daysPassed === 7) return "Last Week";


    // Months and years
    const monthsPassed = Math.floor(daysPassed / 30)
    const yearsPassed = Math.floor(daysPassed / 365)
    if (monthsPassed >= 1 && monthsPassed < 12) {
        return monthsPassed === 1 ? "1 month ago" : `${monthsPassed} month ago.`
    }

    if (yearsPassed >= 1) {
        return yearsPassed === 1 ? `1 year ago` : `${yearsPassed} years ago.`
    }

    //padstart works on string so that is why we should convert our getMethod to string first

    const options = {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
    };

    const formattedDate = new Intl.DateTimeFormat(locale, options).format(date);
    return formattedDate
}


const formatDate = (locale) => {

    const options = {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
    };
    const date = new Date()
    const formattedDate = new Intl.DateTimeFormat(locale, options).format(date);
    return formattedDate
}


//3. Formatting Currency

const formatCurrency = (value, locale, currency) => {

    return new Intl.NumberFormat(locale, {

        style: 'currency',
        currency: currency
    }).format(value)
}

console.log(formatCurrency(2500, 'en-US', 'USD'));

//4. Set Interval



const startLogOutTimer = () => {

    // We bring this function outside our setInterval because it was runinng after one second
    // and we could not see the timer starts immediately from time =120.
    const tick = () => {

        const min = String(Math.trunc(time / 60)).padStart(2, "0")
        const sec = String(time % 60).padStart(2, "0")

        // In each call print the remaining time to UI
        labelTimer.textContent = `${min}:${sec}`


        //When 0 seconds, stop the timer and logout the suer
        if (time === 0) {

            clearInterval(timer)
            console.log('Log in out successfully')
            labelWelcome.textContent = `Log in to get started`
            containerApp.style.opacity = 0
            labelWelcome.style.color = "black"

        }

        // Decrease by 1 second
        time--

    }



    //set timer to 5 minutes
    let time = 120

    // tick() call it immediately
    tick()
    // call the timer every second
    const timer = setInterval(tick, 1000)
    // return the timer because we need it later for reseting it when another user logged in while one is logged in
    // make it global variable so that we can use it later in our log in addEventListener
    return timer
}


//5. Reseting timer 

const resetTimer = () => {

    if (timer) clearInterval(timer)

    timer = startLogOutTimer()
}

/////////////////////////////////////////////////

// 1. create a function for movements

const showMovements = function (acc) {

    containerMovements.innerHTML = ""

    acc.movements.forEach(function (mov, idx) {

        const type = mov.amount > 0 ? "deposit" : "withdrawal"
        const html =
            `<div class="movements__row">
                <div class="movements__type movements__type--${type}">${idx + 1} ${type}</div>
                <div class="movements__date">${showDate(mov.date)}</div>
                <div class="movements__value">${formatCurrency(mov.amount, acc.locale, acc.currency)}</div>              
            </div>`
        containerMovements.insertAdjacentHTML('afterbegin', html)
    })
}


// 2. Show Balance 
const calcPrintBalance = (account) => {

    account.balance = account.movements.reduce((acc, mov) => acc + mov.amount, 0)
    labelBalance.textContent = `${account.balance.toFixed(2)}€`
}

//3. Show calculate display summary
const calcDisplaySummary = (account) => {

    //3.1 Display positive movements.amount as income
    const income = account.movements.filter(move => move.amount > 0).reduce((acc, mov) => acc + mov.amount, 0)
    labelSumIn.textContent = `${income.toFixed(2)}€`

    //3.2 Display negative movements.amount as outcome, get rid of negative sign
    const outcome = account.movements.filter(move => move.amount < 0).reduce((acc, mov) => acc + mov.amount, 0)
    // get rid of negative sign value too
    labelSumOut.textContent = `${Math.abs(outcome.toFixed(2))}€`

    //3.3 Display interest . Interest is 1.2% on each deposit and at least interest should be one to be added in final interest
    const interest = account.movements.filter(move => move.amount > 0).map(deposit => (deposit.amount * account.interestRate) / 100).reduce((acc, int) => acc + int, 0)

    labelSumInterest.textContent = `${interest.toFixed(2)}€`
}


//4. Update UI

const updateUI = (acc) => {

    // Display movements.amount
    showMovements(acc)

    // Print balance
    calcPrintBalance(acc)

    // Display summary
    calcDisplaySummary(acc)

}


//5. Create login credential part

let currentUser, timer; // we need it later in other function that is why i take it outside of the addeventlistener
let receiverAccount;
btnLogin.addEventListener("click", function (e) {

    e.preventDefault()
    // both username and inputLoginUsername are strings
    // let currentUser 
    currentUser = accounts.find(user => user.username === inputLoginUsername.value)

    // currentUser.pin is number and inputLoginPin is string, so we convert inputLoginPin into number bc its always a string.

    if (currentUser?.pin === Number(inputLoginPin.value)) {
        console.log('Log in successful')
        containerApp.style.opacity = 1

        //Display UI Message
        labelWelcome.textContent = ` Welcome back ${currentUser.owner.split(" ")[0]} !`
        labelWelcome.style.color = "green"

        //Clear input fields.
        inputLoginUsername.value = ""
        inputLoginPin.value = ""

        updateUI(currentUser)
        labelDate.textContent = formatDate(currentUser.locale)


        resetTimer()
    }

    else {
        console.log('Log in not successful Try again')
        labelWelcome.textContent = ` Log in not successful Try again `
        labelWelcome.style.color = "red"
        containerApp.style.opacity = 0
    }
})


//6. Sorting movements.amount of the account holder

let sorted = false
btnSort.addEventListener('click', function (e) {

    e.preventDefault()
    if (!sorted) {
        const movCopy = currentUser.movements.slice()
        const sortedArray = movCopy.sort((a, b) => a.amount - b.amount)
        console.log("sortedArray", sortedArray)
        showMovements({
            movements: sortedArray, locale: currentUser.locale,
            currency: currentUser.currency
        })
    }
    else {
        showMovements(currentUser)
    }
    sorted = !sorted
})



//7. Transferring money to user


//1. create eventListener on button

btnTransfer.addEventListener('click', function (e) {
    e.preventDefault()

    receiverAccount = accounts.find(user => user.username === inputTransferTo.value)
    let amountToTransferInput = Number(inputTransferAmount.value)


    //2. transfer to (currentUser) input value and amount value
    inputTransferTo.value = ""
    inputTransferAmount.value = ""

    if (amountToTransferInput <= 0) {
        console.log(' Insert valid amount. the amount should greater than 0')
        return
    }

    if (receiverAccount?.username !== currentUser.username && amountToTransferInput > 0 && currentUser.balance >= amountToTransferInput) {

        //3. Transfer it to the user
        console.log("receiver amount", receiverAccount.movements)
        receiverAccount.movements.push({ amount: amountToTransferInput })


        currentUser.movements.push({ amount: -amountToTransferInput })

        console.log('Transfer Successfully')
        // Update UI
        updateUI(currentUser)

        // Reset Timer
        resetTimer()

    }

    else {
        console.log(' You cant send transfer to your self or you dont have enough amount in your account')
    }

})



// 8. Loan Request
btnLoan.addEventListener('click', function (e) {

    e.preventDefault()

    let loanAmount = Number(inputLoanAmount.value)


    let depositRequest = currentUser.movements.some(mov => mov.amount >= loanAmount * 0.1)


    if (loanAmount > 0 && depositRequest) {

        // Add the movement to currentuser movement
        currentUser.movements.push({ amount: loanAmount })
        console.log(currentUser.movements.amount)
        // update ui
        updateUI(currentUser)

        // reset Timer

        resetTimer()
    }

    else {
        console.log("Loan could not  be granted")
    }
    inputLoanAmount.value = ""
})


//9. Delete or close an account

btnClose.addEventListener('click', function (e) {
    e.preventDefault()

    // match both the input value with the currentusername and currentuser.pin
    if (inputCloseUsername.value === currentUser.username && Number(inputClosePin.value) === currentUser.pin) {


        // Deletion

        //1. first find the user by index number, which is currentUser in our case
        const userToDelete = accounts.findIndex(acc => acc.username === currentUser.username)

        //2. use splice method to delete that account from our accounts array
        accounts.splice(userToDelete, 1)
        console.log(accounts)
        //3. Also hide UI
        containerApp.style.opacity = 0
        labelWelcome.textContent = `Log in to get started`
        labelWelcome.style.color = "black"
        console.log('account ready to delete')

    }

    else {
        console.log('its not your account')
    }
    //4. Clear field because we should clear it after the deletion not before the deletion. (another way to eqaul variables)
    inputCloseUsername.value = inputClosePin.value = ""
})


// create a username in each account. use at sideeffect no return
const createUserName = (accts) => {

    //1. for accounts don't use map because we don't want to create new array but modify them. we use forEach
    // we do some work here no need to return
    accts.forEach(function (user) {
        // new property we created with username in our user object 
        user.username = user.owner.toLowerCase().split(" ").map(ele => ele.slice(0, 1)).join("")
    })
}
createUserName(accounts)

//10. Log out 

btnLogout.addEventListener('click', function (e) {

    e.preventDefault()
    containerApp.style.opacity = 0
    labelWelcome.textContent = `Log in to get started`
    labelWelcome.style.color = "black"
    console.log('You are logged out')


    //4. Clear field because we should clear it after the deletion not before the deletion. (another way to eqaul variables)
    inputCloseUsername.value = inputClosePin.value = ""


})
 */





// Helper Functions

//1. Update UI

const updateUI = (acc) => {
    showMovements(acc)
    calcDisplaySummary(acc)
    calcBalance(acc)
}

//2. Logout function


const delLogOut = () => {

    inputCloseUsername.value = ""
    inputClosePin.value = ""
    containerApp.style.opacity = 0
    labelWelcome.textContent = `Log in to get started`

}

// Emoji function



let currentUser, timer;
let todaysDate = new Date().toISOString()
// 1. Show Movements
const showMovements = (acc) => {

    containerMovements.innerHTML = ""
    acc.movements.forEach((mov, idx) => {

        const type = mov.amount > 0 ? "deposit" : "withdrawal"
        const html = `<div class="movements__row">
              <div class="movements__type movements__type--${type}"> ${idx + 1} ${type}</div>
              <div class="movements__date">${formatDate(acc.locale, mov.date)}</div>
              <div class="movements__value">${formatCurrency(mov.amount, acc.locale, acc.currency)}</div>
            </div>`

        containerMovements.insertAdjacentHTML('afterbegin', html)

    })
}


//2. Create login users, //1. for accounts don't use map because we don't want to create new array but modify them. we use forEach
// we do some work here no need to return
const createUser = (accs) => {

    accs.forEach(function (acc) {

        const user = acc.owner.toLowerCase().split(" ").map(letters => letters[0]).join("")
        acc.username = user

    })
}

createUser(accounts)

//3. user log in. log in credentials
btnLogin.addEventListener("click", function (e) {

    e.preventDefault()

    currentUser = accounts.find(user => user.username == inputLoginUsername.value)

    if (currentUser?.pin === Number(inputLoginPin?.value)) {
        labelWelcome.textContent = `Welcome back ${currentUser.owner.split(" ").slice(0, 1)} 😊`
        console.log(' You are logged in')

        containerApp.style.opacity = 1

        showMovements(currentUser)
        inputLoginUsername.value = ""
        inputLoginPin.value = ""

        calcBalance(currentUser)
        calcDisplaySummary(currentUser)

        labelDate.textContent = `${formatDate(currentUser.locale, todaysDate)} `
        //logOutTimer()

        resetTimer()
    }

    else {
        console.log(' Check your credentials')

    }
})

//4. Show Balance
const calcBalance = (account) => {

    account.balance = account.movements.reduce((acc, mov) => acc + mov.amount, 0)
    labelBalance.textContent = `${formatCurrency(account.balance.toFixed(2), account.locale, account.currency)}`

}

const calcDisplaySummary = (account) => {


    //1. Calculate Income
    const inCome = account.movements.filter(mov => mov.amount > 0).reduce((acc, curr) => acc + curr.amount, 0)

    //2. Calculate Outcome
    const outCome = account.movements.filter(mov => mov.amount < 0).reduce((acc, curr) => acc + curr.amount, 0)


    //3. Calculate Interest
    //Interest is 1.2% on each deposit and at least interest should be one to be added in final interest
    const interest = account.movements.filter(mov => mov.amount > 0).map(deposit => (deposit.amount * account.interestRate) / 100).reduce((acc, curr) => acc + curr, 0)

    labelSumIn.textContent = `${inCome.toFixed(2)}€`
    labelSumOut.textContent = `${Math.abs(outCome).toFixed(2)}€`
    labelSumInterest.textContent = `${interest.toFixed(2)}€`
}


//5. Transfer eventlistener to send amount
btnTransfer.addEventListener('click', function (e) {

    e.preventDefault()
    //1. grab the user and the amount

    const receiverAccount = accounts.find(user => user.username === inputTransferTo.value)
    const transferAmount = Number(inputTransferAmount.value)
    resetTimer()
    console.log(currentUser)

    //1. Do not send to yourself
    if (receiverAccount?.username == currentUser.username) {

        console.log(" You can not send transfer to yourself")
        inputTransferTo.value = ""
        inputTransferAmount.value = ""
        return
    }

    console.log("currentUser.balance", currentUser.balance)

    //2. send the transfer to the targeted user
    if (receiverAccount && inputTransferAmount?.value && currentUser && transferAmount > 0 && currentUser.balance >= transferAmount) {

        console.log('you can send transfer')

        receiverAccount.movements.push({ amount: transferAmount, date: todaysDate })
        console.log(currentUser)
        currentUser.movements.push({ amount: -transferAmount, date: todaysDate })

        // update UI

        updateUI(currentUser)
        inputTransferTo.value = ""
        inputTransferAmount.value = ""

    }

    else {
        console.log(`Please check transfer user ${receiverAccount?.username} or transfer amount.${inputTransferAmount?.value} `)

    }
   

})

//6. Loan request function

btnLoan.addEventListener('click', function (e) {
    e.preventDefault()
    resetTimer()
    // Any deposit amount of user should be greater or equals to loan amount of 10%
    let loanAmount = Number(inputLoanAmount.value)
    let depositAmount = currentUser.movements.some(mov => mov.amount >= loanAmount * 0.1)

    if (loanAmount && depositAmount) {

        currentUser.movements.push({ amount: loanAmount, date: todaysDate })
        updateUI(currentUser)
        inputLoanAmount.value = ""
    }

    else {
        console.log('loan will not be granted')

    }

})


//7. Delete Account
btnClose.addEventListener('click', function (e) {

    e.preventDefault()

    //inputCloseUsername.value
    //inputClosePin.value

    if (currentUser.username === inputCloseUsername.value && currentUser.pin === Number(inputClosePin.value)) {

        delLogOut()
        // use splice method to delete the account and by this we want to mutate our accounts array.
        accounts.splice(currentUser, 1)
        console.log(accounts)
        console.log('Account deleted Successfully')

    }
    else {
        console.log('You can not close other user account')
        inputCloseUsername.value = ""
        inputClosePin.value = ""

    }
})

//8. Log out Account

btnLogout.addEventListener('click', function (e) {
    e.preventDefault()
    delLogOut()

    console.log('Please log in')
})


//9. Sorting the movements

let sorted = false
btnSort.addEventListener('click', function (e) {

    e.preventDefault()

    // Toggle: if not sorted → sort, if sorted → return to default
    const sortedMov = sorted ? currentUser.movements : currentUser.movements.slice().sort(function (a, b) {
        return a.amount - b.amount
    })

    showMovements({ ...currentUser, movements: sortedMov })
    sorted = !sorted

})


//10.1 Format Date 

const formatDate = (locale, dateString) => {
    //1. formatting day month year hour minute
    const date = new Date(dateString) // no in milliseconds
    const now = new Date();
    const options = {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    };


    //2. Formatting Today, Yesterday, last week etc
    const daysPassed = Math.round(Math.abs((now - date) / (1000 * 60 * 60 * 24)))

    //3. Format in all languages
    const rtf = new Intl.RelativeTimeFormat(locale, {
        numeric: 'auto'
    })

    if (daysPassed === 0) return rtf.format(0, 'day')
    if (daysPassed === 1) return rtf.format(-1, 'day')
    if (daysPassed > 1 && daysPassed < 7) return rtf.format(-daysPassed, 'day')
    if (daysPassed == 7) return rtf.format(-1, 'week')


    return new Intl.DateTimeFormat(locale, options).format(date)

}

//11. Formatting currency

const formatCurrency = (value, locale, currency) => {

    return Intl.NumberFormat(locale, {

        style: 'currency',
        currency: currency


    }).format(value)

}

//11. Logout Timer

const logOutTimer = () => {

    // first create you watch ticker
    let time = 3000
    const ticker = () => {

        const min = String(Math.trunc(time / 60)).padStart(2, "0")
        const sec = String(time % 60).padStart(2, "0")
        labelTimer.textContent = `${min}:${sec}`


        //2.we should place our  if condition here because here the time is detecting

        if (time === 0) {

            console.log('You will be loged out')

            clearInterval(timer)
            labelWelcome.textContent = `Log in to get started`
            containerApp.style.opacity = 0
        }


        time--
    }

    // call ticker 
    ticker()

    // 2. Run here call ticker after every second
    const timer = setInterval(ticker, 1000)
    return timer
}

//12. Reset timer after different usser login
const resetTimer = () => {

    //1. first clear the time
    if (timer) clearInterval(timer)
    //2. Call the timer again
    timer = logOutTimer()

}


//13. Reading instruction
btnInstruction.addEventListener('click', function (e) {
    e.preventDefault()
    containerModal.style.display = "flex"
})

btnInstructionClose.addEventListener('click', function (e) {
    e.preventDefault()
    containerModal.style.display = "none"
})