# 2. 📊 Analytics — Missing Event ID

## Problem

You're working on an analytics system.

A user session should generate event IDs sequentially:

```text
0 → n
```

Your logging service received:

```js
const eventIds = [0, 1, 2, 4, 5, 6];
```

### Question

One event was never recorded.

Which event ID is missing?

### Expected Output

```text
3
```

---

## Real Engineering Scenario

This problem could help detect missing analytics events.

For example:

```text
User opened page
      ↓
Clicked button
      ↓
Added product
      ↓
❌ Missing event
      ↓
Completed payment
```

You could investigate why event `3` wasn't received.

---

## Engineering Requirements

- Don't sort the array.
- Don't create another array.
- Solve it in **O(n)** time.
- Use **O(1)** extra space.

---

## Approach

The event IDs start from `0`.

The complete sequence should be:

```text
0 → 1 → 2 → 3 → 4 → 5 → 6
```

But we received:

```text
0 → 1 → 2 → 4 → 5 → 6
```

So `3` is missing.

We can calculate the expected sum of numbers from `0` to `n`:

```text
n * (n + 1) / 2
```

Because the array has `6` elements and one event is missing:

```js
const n = eventIds.length;
```

Therefore:

```text
n = 6
```

Expected sum:

```text
6 * 7 / 2 = 21
```

Actual sum:

```text
0 + 1 + 2 + 4 + 5 + 6 = 18
```

Missing event:

```text
21 - 18 = 3
```

---

## JavaScript Solution

```js
const eventIds = [0, 1, 2, 4, 5, 6];

function missingEventId(eventIds) {
    const n = eventIds.length;

    const expectedSum = n * (n + 1) / 2;

    let actualSum = 0;

    for (let i = 0; i < eventIds.length; i++) {
        actualSum += eventIds[i];
    }

    return expectedSum - actualSum;
}

console.log(missingEventId(eventIds));
// 3
```

---

## Step-by-Step

### Step 1 — Find `n`

```js
const n = eventIds.length;
```

The array contains:

```text
[0, 1, 2, 4, 5, 6]
```

So:

```text
eventIds.length = 6
```

Since the sequence starts at `0`, the complete range is:

```text
0 → 6
```

Therefore:

```text
n = 6
```

---

### Step 2 — Calculate the Expected Sum

```js
const expectedSum = n * (n + 1) / 2;
```

For `n = 6`:

```text
6 * 7 / 2 = 21
```

The complete sequence has:

```text
0 + 1 + 2 + 3 + 4 + 5 + 6 = 21
```

---

### Step 3 — Calculate the Actual Sum

```js
let actualSum = 0;

for (let i = 0; i < eventIds.length; i++) {
    actualSum += eventIds[i];
}
```

The received event IDs are:

```text
0 + 1 + 2 + 4 + 5 + 6 = 18
```

So:

```text
actualSum = 18
```

---

### Step 4 — Find the Missing Event

```js
return expectedSum - actualSum;
```

Therefore:

```text
21 - 18 = 3
```

The missing event ID is:

```text
3
```

---

## Visual Explanation

```text
Expected events:

0 → 1 → 2 → 3 → 4 → 5 → 6
              ↑
           missing


Received events:

0 → 1 → 2 → ❌ → 4 → 5 → 6
              ↑
          event ID 3
```

---

## Complexity

| Requirement | Complexity |
|---|---|
| Time | **O(n)** |
| Extra Space | **O(1)** |
| Sorting | ❌ No |
| Extra Array | ❌ No |

### Time Complexity — O(n)

We loop through the array once:

```js
for (let i = 0; i < eventIds.length; i++) {
    actualSum += eventIds[i];
}
```

Therefore:

```text
O(n)
```

### Space Complexity — O(1)

We only use a fixed number of variables:

```js
n
expectedSum
actualSum
```

No additional array is created.

Therefore:

```text
O(1)
```

---

## Interview Explanation

> "The event IDs start from 0, so if the array contains `n` elements, the complete range is `0` to `n`. I calculate the expected sum using `n * (n + 1) / 2`, then calculate the actual sum of the received event IDs. The difference between the expected and actual sums gives me the missing event ID. This runs in O(n) time and uses O(1) extra space."

---

## Example

### Input

```js
[0, 1, 2, 4, 5, 6]
```

### Expected

```text
0 + 1 + 2 + 3 + 4 + 5 + 6 = 21
```

### Actual

```text
0 + 1 + 2 + 4 + 5 + 6 = 18
```

### Missing

```text
21 - 18 = 3
```

### Output

```text
3
```

---

## Key Difference from the Invoice Problem

| Problem | Sequence | How to calculate `n` |
|---|---|---|
| Invoice | `1 → n` | `array.length + 1` |
| Event ID | `0 → n` | `array.length` |

The sum formula is the same:

```text
n * (n + 1) / 2
```

The important difference is that **event IDs start from `0`**, while invoice numbers start from `1`.
