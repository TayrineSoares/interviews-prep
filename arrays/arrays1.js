// BASIC REVIEW CONCEPTS 

//FINDING UNIQUE CITIES 
const trips = [
  { city: "Lisbon" },
  { city: "Porto" },
  { city: "Lisbon" },
  { city: "Madrid" }
];


const uniqueCities = (trips) => {
  let unique = []; 

  // map returns a new array. we dont need a new array so we can just use forEach
  trips.forEach((trip) => {
    if (!unique.includes(trip.city)){
      unique.push(trip.city);
    }
  });
  console.log(unique);
  return unique;
}

//uniqueCities(trips);
// return ["Lisbon", "Porto", "Madrid"]

// ------------------------------------------

// COUNT BY CATEGORY 
const items = [
  { type: "fruit" },
  { type: "fruit" },
  { type: "vegetable" },
];

const countByCategory = (arrayOfItems) => {
  let counts = {};
  arrayOfItems.forEach((item) => {
    if (!counts[item.type]) {
      counts[item.type] = 1;
    }
    else { 
      counts[item.type]++;
    }
})
  console.log(counts);
  return counts;
}

//countByCategory(items);
// return { fruit: 2, vegetable: 1 }

// ------------------------------------------------

// FIND THE MOST EXPENSIVE PRODUCT 

const products = [
  { name: "Apple", price: 1.5 },
  { name: "Banana", price: 0.9 },
  { name: "Mango", price: 2.2 },
];

const mostExpensive = (arrayOfProducts) => {
  let price = 0;
  let expensive = "";
  arrayOfProducts.forEach((product) => {
    if (product.price > price) {
      price = product.price; 
      expensive = product.name;
    }
  })

  console.log(expensive);
  return expensive;
}

//mostExpensive(products)
// return "Mango"

// ----------------------------------------------------

//MINI CHALLENGE 
// Merge cart line items

const cart = [
  { id: "a1", name: "Tote",  price: 20, qty: 1 },
  { id: "b2", name: "Mug",   price: 12, qty: 2 },
  { id: "a1", name: "Tote",  price: 20, qty: 3 },
]

const optimizeCart = (cart) => {
  let newCart = [];

  cart.forEach((item) => {
    // look for an item with the same id in newCart
    const existing = newCart.find((product) => product.id === item.id);

    if (existing) {
      existing.qty += item.qty
    }
    else {
      newCart.push({...item});
      // this shallow copy is similar to doing newCart.push(item);
    }
  });
  console.log(newCart);
  return newCart;

}; 

//optimizeCart(cart); 
//[
//   { id: "a1", name: "Tote", price: 20, qty: 4 },
//   { id: "b2", name: "Mug",  price: 12, qty: 2 },
// ]

// --------------------------------------------------

// B) SORT TRIPS BY TOTAL NIGHTS (TIES BY CITY NAME)
//group by city 
// calculate total nights per city 
// sort by total nights 

const trips2 = [
  { city: "Porto",  start: "2025-05-04", end: "2025-05-06" }, // 2
  { city: "Lisbon", start: "2025-05-01", end: "2025-05-04" }, // 3
  { city: "Lisbon", start: "2025-05-10", end: "2025-05-11" }, // 1
]; 

const sortTripsByCity = (trips) => {
  const cityTotals = {};
  
  trips.map((trip) => {
    // calculate nights difference in days for each trip 
    const startDate = new Date(trip.start);
    const endDate = new Date(trip.end);    
    const nights = (endDate - startDate) / (1000 * 60 * 60 * 24); 

    if (isNaN(nights) || nights < 0) nights = 0;


    // group them by city 
    // expected result of this : cityTotals = { Porto: 2, Lisbon: 4 }
    if (!cityTotals[trip.city]) {
      cityTotals[trip.city] = nights;
    } else {
      cityTotals[trip.city] += nights;
    }

  });

  // convert object into an array 
  const result = [];
  for (const city in cityTotals) {
    result.push({
      city:city, 
      nights: cityTotals[city]
    })
  }

  // sort by nights 
  const sortedResult = result.sort((a, b) => {
    return b.nights - a.nights;
  })

  return sortedResult;

}; 

//console.log(sortTripsByCity(trips2)); 
// Expected output 
// [
//   { city: "Lisbon", nights: 4 },
//   { city: "Porto",  nights: 2 }
// ]

// ----------------------------------------------------------

// RETURN THE TOTAL AMOUNT SPENT PER USER AS AN ARRAY OF OBJECTS

const purchases = [
  { user: "Ana", amount: 20 },
  { user: "Ben", amount: 35 },
  { user: "Ana", amount: 15 },
];

const totalPerUser = (purchases) => {
  totals = {}; 

  purchases.forEach((purchase) => {
    if (!totals[purchase.user]){
      totals[purchase.user] = purchase.amount; 
    } else {
      totals[purchase.user] += purchase.amount;
    }
      
   })

  //convert into an array 
  const amountPerUser = []; 
    for (const user in totals) {
      amountPerUser.push({user:user, total: totals[user]});
  
    }

  return amountPerUser;

}

console.log(totalPerUser(purchases));


// expected output 
// [
//   { user: "Ana", total: 35 },
//   { user: "Ben", total: 35 }
// ]
