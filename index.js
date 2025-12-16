//
let addTransaction = [
  {
    berorBalance: 2000,
    Amount: 200,
    Type: "Deposit",
    afterBalance: 20200,
  },
];

let Showtable = () => {
  let tbody = document.querySelector("tbody");
  tbody.innerHTML = "";
  addTransaction.forEach((el, index) => {
    tbody.innerHTML += `
    <tr>
    <th>${index + 1}</th>
    <th>${el.berorBalance}</th>
    <th>${el.Amount}</th>
    <th>${el.Type}</th>
    <th>${el.afterBalance}</th>
    </tr>`;
  });
};
Showtable();

let addBalance = () => {
  let Balance = document.querySelector("#Balance");
  let Myinput = document.querySelector("#Myinput");
  let Add = +Myinput.value;
  let current = +Balance.value;
  let AddTransaction = {
    berorBalance: Add,
    Amount: current,
    Type: "Deposit",
    afterBalance: current + Add,
  };

  addTransaction.push(AddTransaction);
  Myinput.value = current + Add;
  Balance.value = "";
  Showtable();
};
let deleteBalance = () => {
  let Balance = document.querySelector("#Balance");
  let Myinput = document.querySelector("#Myinput");
  let Add = +Myinput.value;
  let current = +Balance.value;
  let deleteTransaction = {
    berorBalance: Add,
    Amount: current,
    Type: "WithDrow",
    afterBalance:Add - current  ,
  };
  addTransaction.push(deleteTransaction);
  if (Add >= 1) {
    Myinput.value = Add - current;
  }

  Showtable();
};
