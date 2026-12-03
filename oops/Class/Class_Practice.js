class Car {

    carName = "BMW";
    color = "Black";
    speed = 220;
    wheels = 4;
    feature = "Full";

    start() {
        console.log("Starting the car");
    }

    race() {
        console.log("Accelerating the car");
    }
    
    stop() {
        console.log("Stopping the car");
    }
}


// ================== OBJECT CREATION ==================
let myCar = new Car();

console.log(myCar.color); // Black
myCar.start();
myCar.race();
myCar.stop();