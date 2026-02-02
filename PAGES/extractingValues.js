const bankAccount = {
    faisal : {
    name : 'Faisal',
    balance : 1000,
    deposit (amount) {
        this.balance += amount;
    },
    withdrawal (amount) {
        this.balance -= amount;
    },
    },

    saad : {
    name : 'Saad',
    balance : 1500,
    deposit (amount) {
        this.balance += amount;
    },
    withdrawal (amount) {
        this.balance -= amount;
    },
    },

    faizan : {
    name : 'Faizan',
    balance : 1200,
    deposit (amount) {
        this.balance += amount;
    },
    withdrawal (amount) {
        this.balance -= amount;
    },
    }

};

bankAccount.saad.deposit(500);
console.log(bankAccount);

let accountHoldersKeys = Object.keys(bankAccount); // return's keys Array
console.log(accountHoldersKeys);

let accountHoldersValue = Object.values(bankAccount); // return's Array of Object each object values  
                                                     // can be extracted by index & dot notation.
console.log(accountHoldersValue);
console.log(accountHoldersValue[0].name);
console.log(accountHoldersValue[1].balance);

let accountHoldersDetails = Object.entries(bankAccount); // return's Array and creating each key Array of Object. Values can be extracted by index and dot notation.
console.log(accountHoldersDetails);
console.log(accountHoldersDetails[0][1].name);
console.log(accountHoldersDetails[1][1].name);

for(let i = 0; i < accountHoldersDetails.length; i ++){
    console.log(`Account Holder Name    : : ${accountHoldersDetails[i][1].name}`);
    console.log(`Account Holder Balance : : ${accountHoldersDetails[i][1].balance}`);

}

/*
FINAL GUIDELINES (MEMORIZE THESE)

✅ Objects group data + behavior
✅ Methods = functions inside objects
✅ Use this carefully
✅ Objects are passed by reference

*/