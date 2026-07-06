const carCanvas=document.getElementById("carCanvas");
carCanvas.width=200;
const networkCanvas=document.getElementById("networkCanvas");
networkCanvas.width=300;

const carCtx = carCanvas.getContext("2d");
const networkCtx = networkCanvas.getContext("2d");

const road=new Road(carCanvas.width/2,carCanvas.width*0.9);

const N=400;
let cars=generateCars(N);
let bestCar=cars[0];
let traffic=generateTraffic();

loadBrain();
animate();

function loadBrain(){
    if(localStorage.getItem("bestBrain")){
        const savedBrain=JSON.parse(localStorage.getItem("bestBrain"));
        if(savedBrain.levels[0].inputs.length!==cars[0].brain.levels[0].inputs.length){
            localStorage.removeItem("bestBrain");
        }else{
            for(let i=0;i<cars.length;i++){
                cars[i].brain=JSON.parse(
                    localStorage.getItem("bestBrain"));
                if(i!=0){
                    NeuralNetwork.mutate(cars[i].brain,0.2);
                }
            }
        }
    }
}

function restart(){
    save();
    cars=generateCars(N);
    bestCar=cars[0];
    traffic=generateTraffic();
    loadBrain();
}

function save(){
    localStorage.setItem("bestBrain",
        JSON.stringify(bestCar.brain));
}

function discard(){
    localStorage.removeItem("bestBrain");
}

function generateCars(N){
    const cars=[];
    for(let i=1;i<=N;i++){
        cars.push(new Car(road.getLaneCenter(1),100,30,50,"AI",3));
    }
    return cars;
}

function generateTraffic(){
    const traffic=[];
    const waveCount=Math.floor(Math.random()*4)+6; // 6-9 waves
    let currentY=-100;

    for(let w=0;w<waveCount;w++){
        // each wave has 3-6 rows of cars
        const rowCount=Math.floor(Math.random()*4)+3;

        for(let r=0;r<rowCount;r++){
            // 1 or 2 cars per row (never all 3 lanes blocked)
            const carsInRow=Math.random()<0.4?2:1;
            const lanes=[0,1,2];
            // shuffle lanes
            for(let i=lanes.length-1;i>0;i--){
                const j=Math.floor(Math.random()*(i+1));
                [lanes[i],lanes[j]]=[lanes[j],lanes[i]];
            }

            for(let c=0;c<carsInRow;c++){
                traffic.push(new Car(
                    road.getLaneCenter(lanes[c]),
                    currentY,
                    30,50,"DUMMY",2,getRandomColor()
                ));
            }

            // spacing between rows within a wave (100-200)
            currentY-=Math.floor(Math.random()*100)+100;
        }

        // clear gap between waves (250-450)
        currentY-=Math.floor(Math.random()*200)+250;
    }

    return traffic;
}

function animate(time){
    // auto-restart when all cars have crashed
    if(cars.every(c=>c.damaged)){
        restart();
    }

    for(let i=0;i<traffic.length;i++){
        traffic[i].update(road.borders,[]);
    }
    for(let i=0;i<cars.length;i++){
        cars[i].update(road.borders,traffic);
    }
    bestCar=cars.find(
        c=>c.y==Math.min(
            ...cars.map(c=>c.y)
        ));

    carCanvas.height=window.innerHeight;
    networkCanvas.height=window.innerHeight;

    carCtx.save();
    carCtx.translate(0,-bestCar.y+carCanvas.height*0.7);

    road.draw(carCtx);
    for(let i=0;i<traffic.length;i++){
        traffic[i].draw(carCtx);
    }
    carCtx.globalAlpha=0.2;
    for(let i=0;i<cars.length;i++){
        cars[i].draw(carCtx);
    }
    carCtx.globalAlpha=1;
    bestCar.draw(carCtx,true);

    carCtx.restore();

    networkCtx.lineDashOffset=-time/50;
    Visualizer.drawNetwork(networkCtx,bestCar.brain);
    requestAnimationFrame(animate);
}