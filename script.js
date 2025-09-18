const userOrder = prompt(
  "please enter your requested flavors separated by a comma.",
  "vanilla,vanilla,strawberry,chocolate,boysenberry."
);

const requestedFlavors = userOrder.split(",");

console.log(requestedFlavors);

const orders = {};

for (let i = 0; i < requestedFlavors.length; i++) {
  if (!(requestedFlavors[i] in orders)) {
    orders[requestedFlavors[i]] = 1;
  } else {
    orders[requestedFlavors[i]] += 1;
  }
}

console.log(orders);
