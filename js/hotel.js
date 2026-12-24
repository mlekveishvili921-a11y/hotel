const NIGHT_PRICE = 100;
const LONG_STAY_PRICE = 80;
const BREAKFAST_PRICE = 15;

// 1. ოთახის ფასი: პირველი 2 ღამე — 100 ₾, მე-3 ღამიდან — 80 ₾
function getRoomCost(nights) {
    let cost = 0;

    for (let night = 1; night <= nights; night++) {
        if (night <= 2) {
            cost += NIGHT_PRICE;
        } else {
            cost += LONG_STAY_PRICE;
        }
    }

    return cost;
}

// 2. საუზმის ფასი: ყოველ ღამეზე 15 ₾
function getBreakfastCost(nights, hasBreakfast) {
    let cost = 0;

    if (hasBreakfast) {
        cost = nights * BREAKFAST_PRICE;
        console.log(`საუზმე: ${cost} ₾`);
    }

    return cost;
}

// 3. ჯავშნის სრული ფასი
function getBookingTotal(nights, hasBreakfast) {
    let total = getRoomCost(nights);
    total += getBreakfastCost(nights, hasBreakfast);
    return total;
}

// 4. ჯავშნის დაბეჭდვა
function printBooking(guest, nights, hasBreakfast) {
    const total = getBookingTotal(nights, hasBreakfast);
    console.log(`${guest}: ${nights} ღამე — ${total} ₾`);
}

printBooking('ნინო', 2, false);
printBooking('გიორგი', 4, true);
printBooking('ანა', 1, true);
printBooking('ლევანი', 3, false);