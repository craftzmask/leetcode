/**
 * @param {number} target
 * @param {number[]} position
 * @param {number[]} speed
 * @return {number}
 */
var carFleet = function(target, position, speed) {
    const cars = [];
    for (let i = 0; i < position.length; i++) {
        cars.push({
            position: position[i], 
            speed: speed[i]
        });
    }

    cars.sort((a, b) => b.position - a.position);

    let fleets = 0;
    let slowestAhead = 0;

    for (const { position, speed } of cars) {
        const timeToReach = (target - position) / speed;
        if (timeToReach > slowestAhead) {
            fleets++;
            slowestAhead = timeToReach;
        }
    }

    return fleets;
};