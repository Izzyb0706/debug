import fs from "fs";

function importFile(fileName) {
  let data = JSON.parse(fs.readFileSync("data.json"));
  console.log(data)
  return data;
}

const customers = importFile("data.json");
const prices = customers[0];
customers.splice(0, 1);

let processed = 0;
let total = 0;

function printReciept(customer) {
  processed++;
  console.log(customer);

  const reciept = customer.quantity.map((item, index) => {
    return {
      item: prices.names[index],
      "Selliing price": prices.prices[index],
      quantity: item,
      "Customer Cost": prices.prices[index] * item,
      "Cost to procure": prices.procure[index] * item,
      total: item * prices.prices[index]
    };
  });
  total += reciept.total;

  console.table(reciept);
  return reciept;
}

function main(total) {
  const reciept = customers.map((customer) => printReciept(customer));
  console.log(`orders processed: ${processed}`);
  console.log(`orders total: ${total}`);
}
main(total)
