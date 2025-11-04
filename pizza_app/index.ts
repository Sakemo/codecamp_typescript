let cashInRegister = 100;
let nextOrderId = 0;
let nextPizzaId = 1;
const orderQueue: Order[] = [];

type Pizza = {
  id: number;
  name: string;
  price: number;
};

type Order = {
  id: number;
  pizza: Pizza;
  status: OrderStatus;
};

type OrderStatus = "ordered" | "baking" | "ready" | "delivery" | "completed";

const menu: Pizza[] = [
  { id: nextPizzaId++, name: "Margherita", price: 8 },
  { id: nextPizzaId++, name: "Pepperoni", price: 10 },
  { id: nextPizzaId++, name: "Cheese", price: 10 },
  { id: nextPizzaId++, name: "Veggie", price: 9 },
];

function getPizzaDetail(pizzaIdetifier: string | number): Pizza | undefined {
  let pizzaDetails: Pizza | undefined;
  let typePizzaIdentifier = typeof pizzaIdetifier;

  if (typePizzaIdentifier === "string") {
    pizzaDetails = menu.find(
      (pizza) =>
        pizza.name.toLowerCase() === pizzaIdetifier.toString().toLowerCase()
    );
  } else if (typePizzaIdentifier === "number") {
    pizzaDetails = menu.find((pizza) => pizza.id === pizzaIdetifier);
  }

  if (pizzaDetails != undefined) {
    return pizzaDetails;
  }

  return;
}

function addNewPizza(pizzaObject: Omit<Pizza, "id">): Pizza | undefined {
  if (!pizzaObject) {
    console.error(`error in creating ${pizzaObject}`);
    return;
  }
  let newPizzaObject: Pizza = {
    id: nextPizzaId++,
    ...pizzaObject,
  };
  menu.push(newPizzaObject);
  return newPizzaObject;
}

function findPizza(pizzaName: string): Pizza | undefined {
  pizzaName = pizzaName.toLowerCase();
  for (let i = 0; i < menu.length; i++) {
    let flavor = menu[i].name.toLowerCase();
    if (flavor == pizzaName) {
      let pizza: Pizza = menu[i];
      return pizza;
    }
  }
}

function placeOrder(pizza: string): Order | undefined {
  const selectedPizza = findPizza(pizza);
  if (!selectedPizza) {
    console.error(`${pizza} does not exist`);
    return;
  }
  let orderStatus: OrderStatus = "ordered";
  const newOrder: Order = {
    id: nextOrderId++,
    pizza: selectedPizza,
    status: orderStatus,
  };
  orderQueue.push(newOrder);

  cashInRegister += selectedPizza.price;
  return newOrder;
}

/*
function addToArray<T>(array: T[], item: T){
    array.push(item);
    return array;
}

addToArray<Pizza>(menu, {id: nextPizzaId++, name:"Portuguesa", price:12});
addToArray<Order>(orderQueue, { id:nextOrderId++, pizza:menu[2], status:"completed" });
*/

function completeOrder(orderId: number): Order | undefined {
  const selectedOrder = orderQueue.find((order) => order.id === orderId);
  if (!selectedOrder) {
    console.error(`${selectedOrder} does not exist`);
    return;
  }
  selectedOrder.status = "completed";
  return selectedOrder;
}

addNewPizza({ name: "Chicken Bacon Ranch", price: 12 });
addNewPizza({ name: "BBQ Chicken", price: 12 });
addNewPizza({ name: "Spicy Sausage", price: 12 });

placeOrder("BBQ Chicken");
console.log("----------------- MENU ------------------");
console.log(menu);
console.log("------------------ PEDIDOS ---------------------------");
console.log(orderQueue);
console.log("--------------------------------------------------");
console.log(completeOrder(0));
