/*
    You're working on an analytics system.

    A user session should generate event IDs sequentially:
    0 → n

    Your logging service received:
    const eventIds = [0, 1, 2, 4, 5, 6];

    Question

    One event was never recorded.

    Which event ID is missing?

    3

    Expected:
    3
    ------------------------
    Real engineering scenario

    This could help detect:

    User opened page
        ↓
    Clicked button
        ↓
    Added product
        ↓
    ❌ Missing event
        ↓
    Completed payment
*/

const eventIds = [0, 1, 2, 4, 5, 6];

function missingEventsIds(eventIds){
    let n = eventIds.length;
    let eventIdsSum = n * (n+1)/2;

    let eventArraySum = 0;
    for(let i = 0; i < n; i++){
        eventArraySum = eventArraySum + eventIds[i];
    }
    return eventIdsSum - eventArraySum;
}
console.log(missingEventsIds(eventIds))