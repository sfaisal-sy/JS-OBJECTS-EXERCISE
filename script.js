
let toyota = [{}];

function Vehicles (id, model, modelYear, category, instock, image) {
    this.id = id;
    this.model = model;
    this.modelYear = modelYear;
    this.category = category;
    this.instock = instock;
    this.image = image;
};

toyota.aqua = new Vehicles (1, 'aqua', 2012, 'hybrid', true, '/IMAGES/img-1.jpg' );
toyota.corolla = new Vehicles (2, 'corolla', 2015, 'petrol', true, '/IMAGES/img-1.jpg' );
toyota.hilux = new Vehicles (3, '', 2017, 'diesel', false, '/IMAGES/img-1.jpg' );
toyota.landcruiser = new Vehicles (4, 'landcruiser', 2020, 'petrol', true, '/IMAGES/img-1.jpg' );

// console.log(toyota);









let cardRow = document.getElementById('cardRow');

// console.log(toyota.hilux)// let toyotaVehicles = Object.values(toyota);























//  let currentId = 0;

// function generateId() {
//     currentId++;
//     return currentId;
// }
// Explanation
// currentId stores the last used ID
// Every time generateId() runs → ID increases by 1
// Guarantees unique IDs