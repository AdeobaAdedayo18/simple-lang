interface Testcase{
    id:number;
    source:string;
    finalOutput: number[]
}

const baseline: Testcase[] = [
    // ==========================================
    // 1. BASIC EXPRESSIONS & ARITHMETIC
    // ==========================================

    {
        id: 1,
        source: `
            10;
        `,
        finalOutput: [10]
    },
    {
        id: 2,
        source: `
            0;
        `,
        finalOutput: [0]
    },
    {
        id: 3,
        source: `
            10 + 20;
        `,
        finalOutput: [30]
    },
    {
        id: 4,
        source: `
            100 - 35;
        `,
        finalOutput: [65]
    },
    {
        id: 5,
        source: `
            12 * 8;
        `,
        finalOutput: [96]
    },
    {
        id: 6,
        source: `
            (10 + 5) * 4;
        `,
        finalOutput: [60]
    },
    {
        id: 7,
        source: `
            100 - (20 + 30);
        `,
        finalOutput: [50]
    },

    // ==========================================
    // 2. VARIABLE DECLARATION & ASSIGNMENT
    // ==========================================

    {
        id: 8,
        source: `
            let x = 10;
            x;
        `,
        finalOutput: [10]
    },
    {
        id: 9,
        source: `
            let x = 0;
            x;
        `,
        finalOutput: [0]
    },
    {
        id: 10,
        source: `
            let x = 10;
            let y = 20;
            x + y;
        `,
        finalOutput: [30]
    },
    {
        id: 11,
        source: `
            let x = 10;
            let y = 20;
            let z = 30;
            x + y + z;
        `,
        finalOutput: [60]
    },
    {
        id: 12,
        source: `
            let x = 10;
            update x to 50;
            x;
        `,
        finalOutput: [50]
    },
    {
        id: 13,
        source: `
            let x = 10;
            update x to x + 15;
            x;
        `,
        finalOutput: [25]
    },
    {
        id: 14,
        source: `
            let balance = 100;
            update balance to balance + 50;
            update balance to balance - 30;
            balance;
        `,
        finalOutput: [120]
    },
    {
        id: 15,
        source: `
            let x = 5;
            let y = x + 10;
            update x to 100;
            y;
        `,
        finalOutput: [15]
    },

    // ==========================================
    // 3. COMPARISON OPERATORS
    // ==========================================

    {
        id: 16,
        source: `
            let x = 20;
            if (x > 10) {
                update x to 100;
            };
            x;
        `,
        finalOutput: [100]
    },
    {
        id: 17,
        source: `
            let x = 20;
            if (x < 10) {
                update x to 100;
            } else {
                update x to 200;
            };
            x;
        `,
        finalOutput: [200]
    },
    {
        id: 18,
        source: `
            let x = 10;
            if (x >= 10) {
                update x to 50;
            };
            x;
        `,
        finalOutput: [50]
    },
    {
        id: 19,
        source: `
            let x = 10;
            if (x <= 10) {
                update x to 50;
            };
            x;
        `,
        finalOutput: [50]
    },
    {
        id: 20,
        source: `
            let x = 10;
            if (x == 10) {
                update x to 99;
            };
            x;
        `,
        finalOutput: [99]
    },

    // ==========================================
    // 4. IF / ELSE BRANCHING
    // ==========================================

    {
        id: 21,
        source: `
            let age = 25;

            if (age > 18) {
                update age to 100;
            };

            age;
        `,
        finalOutput: [100]
    },
    {
        id: 22,
        source: `
            let age = 15;

            if (age > 18) {
                update age to 100;
            } else {
                update age to 50;
            };

            age;
        `,
        finalOutput: [50]
    },
    {
        id: 23,
        source: `
            let score = 75;
            let grade = 0;

            if (score > 80) {
                update grade to 1;
            } elif (score > 60) {
                update grade to 2;
            } elif (score > 40) {
                update grade to 3;
            } else {
                update grade to 4;
            };

            grade;
        `,
        finalOutput: [2]
    },
    {
        id: 24,
        source: `
            let score = 90;
            let grade = 0;

            if (score > 80) {
                update grade to 1;
            } elif (score > 60) {
                update grade to 2;
            } elif (score > 40) {
                update grade to 3;
            } else {
                update grade to 4;
            };

            grade;
        `,
        finalOutput: [1]
    },
    {
        id: 25,
        source: `
            let score = 30;
            let grade = 0;

            if (score > 80) {
                update grade to 1;
            } elif (score > 60) {
                update grade to 2;
            } elif (score > 40) {
                update grade to 3;
            } else {
                update grade to 4;
            };

            grade;
        `,
        finalOutput: [4]
    },

    // ==========================================
    // 5. BOUNDARY CONDITIONS
    // ==========================================

    {
        id: 26,
        source: `
            let x = 10;
            let result = 0;

            if (x > 10) {
                update result to 1;
            } elif (x == 10) {
                update result to 2;
            } else {
                update result to 3;
            };

            result;
        `,
        finalOutput: [2]
    },
    {
        id: 27,
        source: `
            let x = 10;
            let result = 0;

            if (x >= 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [1]
    },
    {
        id: 28,
        source: `
            let x = 10;
            let result = 0;

            if (x <= 9) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [2]
    },
    {
        id: 29,
        source: `
            let x = 0;
            let result = 0;

            if (x == 0) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [100]
    },

    // ==========================================
    // 6. NESTED CONDITIONALS
    // ==========================================
    {
        id: 30,
        source: `
            let age = 25;
            let hasLicense = 1;
            let result = 0;

            if (age >= 18) {
                if (hasLicense == 1) {
                    update result to 100;
                } else {
                    update result to 200;
                };
            } else {
                update result to 300;
            };

            result;
        `,
        finalOutput: [100]
    },
    {
        id: 31,
        source: `
            let age = 16;
            let hasLicense = 1;
            let result = 0;

            if (age >= 18) {
                if (hasLicense == 1) {
                    update result to 100;
                } else {
                    update result to 200;
                };
            } else {
                update result to 300;
            };

            result;
        `,
        finalOutput: [300]
    },
    {
        id: 32,
        source: `
            let x = 50;
            let result = 0;

            if (x > 10) {
                if (x > 40) {
                    update result to 1;
                } elif (x > 20) {
                    update result to 2;
                } else {
                    update result to 3;
                };
            } else {
                update result to 4;
            };

            result;
        `,
        finalOutput: [1]
    },

    // ==========================================
    // 7. BRANCHING & VARIABLE MUTATION
    // ==========================================

    {
        id: 33,
        source: `
            let x = 10;
            let y = 20;

            if (x < y) {
                update x to x + y;
                update y to x * 2;
            } else {
                update x to 0;
            };

            x + y;
        `,
        finalOutput: [90]
    },
    {
        id: 34,
        source: `
            let balance = 1000;
            let withdrawal = 300;
            let result = 0;

            if (withdrawal < balance) {
                update balance to balance - withdrawal;
                update result to balance;
            } else {
                update result to 0;
            };

            result;
        `,
        finalOutput: [700]
    },
    {
        id: 35,
        source: `
            let x = 5;
            let result = 0;

            if (x > 10) {
                update result to 100;
            } elif (x > 5) {
                update result to 200;
            } elif (x == 5) {
                update result to 300;
            } else {
                update result to 400;
            };

            result;
        `,
        finalOutput: [300]
    },
    {
        id: 36,
        source: `
            let x = 5;
            let result = 0;

            if (x > 10) {
                update result to 100;
            } elif (x > 5) {
                update result to 200;
            } else {
                update result to 300;
            };

            update result to result + 50;
            result;
        `,
        finalOutput: [350]
    },

    // ==========================================
    // 8. MULTIPLE & SEQUENTIAL CONDITIONALS
    // ==========================================

    {
        id: 37,
        source: `
            let x = 5;
            let result = 0;

            if (x > 3) {
                update result to result + 10;
            };

            if (x > 4) {
                update result to result + 20;
            };

            if (x > 5) {
                update result to result + 30;
            };

            result;
        `,
        finalOutput: [30]
    },
    {
        id: 38,
        source: `
            let x = 100;
            let result = 0;

            if (x > 50) {
                update result to 10;
            };

            if (x > 75) {
                update result to result + 20;
            };

            if (x > 90) {
                update result to result + 30;
            };

            result;
        `,
        finalOutput: [60]
    },
    {
        id: 39,
        source: `
            let x = 100;
            let result = 0;

            if (x > 50) {
                update result to 10;
            } else {
                update result to 20;
            };

            if (x < 50) {
                update result to result + 100;
            } else {
                update result to result + 200;
            };

            result;
        `,
        finalOutput: [210]
    },

    // ==========================================
    // 9. COMPLEX BRANCHING
    // ==========================================
    {
        id: 40,
        source: `
            let score = 85;
            let attendance = 70;
            let result = 0;

            if (score >= 80) {
                if (attendance >= 75) {
                    update result to 1;
                } else {
                    update result to 2;
                };
            } elif (score >= 50) {
                update result to 3;
            } else {
                update result to 4;
            };

            result;
        `,
        finalOutput: [2]
    },
    {
        id: 41,
        source: `
            let temperature = 35;
            let result = 0;

            if (temperature > 40) {
                update result to 1;
            } elif (temperature > 30) {
                update result to 2;
            } elif (temperature > 20) {
                update result to 3;
            } elif (temperature > 10) {
                update result to 4;
            } else {
                update result to 5;
            };

            result;
        `,
        finalOutput: [2]
    },
    {
        id: 42,
        source: `
            let x = 100;
            let result = 0;

            if (x > 50) {
                update result to result + 10;

                if (x > 75) {
                    update result to result + 20;

                    if (x > 90) {
                        update result to result + 30;
                    } else {
                        update result to result + 40;
                    };
                } else {
                    update result to result + 50;
                };
            } else {
                update result to 100;
            };

            result;
        `,
        finalOutput: [60]
    },

    // ==========================================
    // 10. LARGER INTEGRATION TESTS
    // ==========================================

    {
        id: 43,
        source: `
            let salary = 5000;
            let yearsWorked = 5;
            let bonus = 0;
            let finalSalary = 0;

            if (yearsWorked > 10) {
                update bonus to 3000;
            } elif (yearsWorked > 5) {
                update bonus to 2000;
            } elif (yearsWorked == 5) {
                update bonus to 1000;
            } else {
                update bonus to 500;
            };

            update finalSalary to salary + bonus;

            finalSalary;
        `,
        finalOutput: [6000]
    },
    // {
    //     id: 44,
    //     source: `
    //         let accountBalance = 10000;
    //         let withdrawal = 3000;
    //         let minimumBalance = 2000;
    //         let result = 0;

    //         if (withdrawal < accountBalance) {
    //             update accountBalance to accountBalance - withdrawal;

    //             if (accountBalance >= minimumBalance) {
    //                 update result to accountBalance;
    //             } else {
    //                 update result to 0;
    //             };
    //         } else {
    //             update result to 0;
    //         };

    //         result;
    //     `,
    //     finalOutput: [7000]
    // },
    {
        id: 45,
        source: `
            let a = 10;
            let b = 20;
            let c = 30;
            let result = 0;

            if (a < b) {
                update result to result + 10;
            };

            if (b < c) {
                update result to result + 20;
            };

            if (a > c) {
                update result to result + 30;
            } else {
                update result to result + 40;
            };

            if (result >= 70) {
                update result to result * 2;
            };

            result;
        `,
        finalOutput: [140]
    },
     // ==========================================
    // 11. BRANCH BOUNDARY TESTING
    // Test values immediately below, at and above
    // comparison boundaries.
    // ==========================================

    // x > 10: below boundary
    {
        id: 46,
        source: `
            let x = 9;
            let result = 0;

            if (x > 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [2]
    },

    // x > 10: exactly at boundary
    {
        id: 47,
        source: `
            let x = 10;
            let result = 0;

            if (x > 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [2]
    },

    // x > 10: above boundary
    {
        id: 48,
        source: `
            let x = 11;
            let result = 0;

            if (x > 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [1]
    },

    // x >= 10: below, at and above boundary
    {
        id: 49,
        source: `
            let x = 9;
            let result = 0;

            if (x >= 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [2]
    },
    {
        id: 50,
        source: `
            let x = 10;
            let result = 0;

            if (x >= 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [1]
    },
    {
        id: 51,
        source: `
            let x = 11;
            let result = 0;

            if (x >= 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [1]
    },

    // x =< 10
    {
        id: 52,
        source: `
            let x = 9;
            let result = 0;

            if (x <= 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [1]
    },
    {
        id: 53,
        source: `
            let x = 10;
            let result = 0;

            if (x <= 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [1]
    },
    {
        id: 54,
        source: `
            let x = 11;
            let result = 0;

            if (x <= 10) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [2]
    },

    // ==========================================
    // 12. ENSURING SKIPPED BRANCHES DO NOT EXECUTE
    // These tests are especially important for
    // jump instructions and instruction pointers.
    // ==========================================

    // Only the first matching branch should execute.
    {
        id: 55,
        source: `
            let x = 100;
            let result = 0;

            if (x > 10) {
                update result to result + 10;
            } elif (x > 20) {
                update result to result + 20;
            } elif (x > 30) {
                update result to result + 30;
            } else {
                update result to result + 40;
            };

            result;
        `,
        finalOutput: [10]
    },

    // A true if branch must skip else.
    {
        id: 56,
        source: `
            let x = 50;
            let result = 0;

            if (x > 10) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [100]
    },

    // A false if branch must skip its body.
    {
        id: 57,
        source: `
            let x = 5;
            let result = 0;

            if (x > 10) {
                update result to 100;
                update result to result + 100;
            } else {
                update result to 50;
            };

            result;
        `,
        finalOutput: [50]
    },

    // A false elif must not execute its body.
    {
        id: 58,
        source: `
            let x = 15;
            let result = 0;

            if (x > 20) {
                update result to 100;
            } elif (x > 30) {
                update result to 200;
            } else {
                update result to 300;
            };

            result;
        `,
        finalOutput: [300]
    },

    // Later branches must not execute after an earlier match.
    {
        id: 59,
        source: `
            let x = 25;
            let result = 0;

            if (x > 20) {
                update result to result + 1;
            } elif (x > 10) {
                update result to result + 10;
            } else {
                update result to result + 100;
            };

            result;
        `,
        finalOutput: [1]
    },

    // Nested condition: inner false branch must not
    // accidentally execute the outer else branch.
    {
        id: 60,
        source: `
            let x = 50;
            let y = 5;
            let result = 0;

            if (x > 10) {
                if (y > 10) {
                    update result to 1;
                } else {
                    update result to 2;
                };
            } else {
                update result to 3;
            };

            result;
        `,
        finalOutput: [2]
    },

    // Nested condition: outer false branch must
    // skip the entire nested conditional.
    {
        id: 61,
        source: `
            let x = 5;
            let y = 100;
            let result = 0;

            if (x > 10) {
                if (y > 10) {
                    update result to 1;
                } else {
                    update result to 2;
                };
            } else {
                update result to 3;
            };

            result;
        `,
        finalOutput: [3]
    },

    // ==========================================
    // 13. REGRESSION TESTS
    // Protect against previously fixed bugs
    // and common compiler implementation errors.
    // ==========================================

    // Updating a variable must not affect another variable.
    {
        id: 62,
        source: `
            let a = 10;
            let b = 20;

            update a to 100;

            a + b;
        `,
        finalOutput: [120]
    },

    // Updating a variable using its current value.
    {
        id: 63,
        source: `
            let counter = 0;

            update counter to counter + 1;
            update counter to counter + 1;
            update counter to counter + 1;
            update counter to counter + 1;

            counter;
        `,
        finalOutput: [4]
    },

    // Multiple declarations should retain their values.
    {
        id: 64,
        source: `
            let a = 10;
            let b = 20;
            let c = 30;

            update b to 200;

            a + b + c;
        `,
        finalOutput: [240]
    },

    // A conditional must not corrupt variables
    // when its condition evaluates to false.
    {
        id: 65,
        source: `
            let a = 10;
            let b = 20;

            if (a > b) {
                update a to 100;
                update b to 200;
            };

            a + b;
        `,
        finalOutput: [30]
    },

    // Multiple independent if statements.
    {
        id: 66,
        source: `
            let x = 10;
            let result = 0;

            if (x == 10) {
                update result to result + 1;
            };

            if (x > 5) {
                update result to result + 10;
            };

            if (x < 20) {
                update result to result + 100;
            };

            result;
        `,
        finalOutput: [111]
    },

    // Conditional execution must not leak into
    // the next instruction.
    {
        id: 67,
        source: `
            let x = 5;
            let result = 0;

            if (x > 10) {
                update result to 100;
            } else {
                update result to 50;
            };

            update result to result + 10;

            result;
        `,
        finalOutput: [60]
    },

    // An elif chain should execute exactly one branch.
    {
        id: 68,
        source: `
            let x = 75;
            let result = 0;

            if (x > 90) {
                update result to result + 1;
            } elif (x > 70) {
                update result to result + 10;
            } elif (x > 50) {
                update result to result + 100;
            } elif (x > 30) {
                update result to result + 1000;
            } else {
                update result to result + 10000;
            };

            result;
        `,
        finalOutput: [10]
    },

    // Conditional execution must preserve the correct
    // value across several nested and sequential branches.
    // {
    //     id: 69,
    //     source: `
    //         let x = 100;
    //         let result = 0;

    //         if (x > 50) {
    //             update result to 10;

    //             if (x > 75) {
    //                 update result to result + 20;
    //             } else {
    //                 update result to result + 30;
    //             };
    //         } else {
    //             update result to 40;
    //         };

    //         if (result > 20) {
    //             update result to result + 100;
    //         } else {
    //             update result to result + 200;
    //         };

    //         result;
    //     `,
    //     finalOutput: [130]
    // },

    // A condition that is false must not prevent
    // subsequent independent conditionals from running.
    {
        id: 70,
        source: `
            let x = 5;
            let result = 0;

            if (x > 10) {
                update result to 100;
            };

            if (x < 10) {
                update result to 50;
            };

            result;
        `,
        finalOutput: [50]
    },

    // Ensure a long elif chain reaches the final else.
    {
        id: 71,
        source: `
            let x = 1;
            let result = 0;

            if (x > 100) {
                update result to 1;
            } elif (x > 80) {
                update result to 2;
            } elif (x > 60) {
                update result to 3;
            } elif (x > 40) {
                update result to 4;
            } elif (x > 20) {
                update result to 5;
            } elif (x > 10) {
                update result to 6;
            } else {
                update result to 7;
            };

            result;
        `,
        finalOutput: [7]
    },

    // Verify that a branch can modify a variable
    // and that a later condition sees the new value.
    {
        id: 72,
        source: `
            let x = 10;
            let result = 0;

            if (x == 10) {
                update x to 50;
            };

            if (x > 40) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [100]
    }
];


const logicalTestCases: Testcase[] = [

    // ==========================================
    // 14. MULTIPLE INDEPENDENT IF / ELIF BLOCKS
    // ==========================================

    // Two independent conditional chains both execute.
    {
        id: 73,
        source: `
            let score = 85;
            let attendance = 90;
            let result = 0;

            if (score >= 80) {
                update result to result + 10;
            } elif (score >= 60) {
                update result to result + 20;
            } else {
                update result to result + 30;
            };

            if (attendance >= 90) {
                update result to result + 100;
            } elif (attendance >= 75) {
                update result to result + 200;
            } else {
                update result to result + 300;
            };

            result;
        `,
        finalOutput: [110]
    },

    // Both independent chains execute their else branches.
    {
        id: 74,
        source: `
            let score = 40;
            let result = 0;

            if (score > 50) {
                update result to result + 10;
            } else {
                update result to result + 20;
            };

            if (score > 60) {
                update result to result + 100;
            } else {
                update result to result + 200;
            };

            result;
        `,
        finalOutput: [220]
    },

    // Multiple elif chains with different matching branches.
    {
        id: 75,
        source: `
            let x = 15;
            let result = 0;

            if (x > 20) {
                update result to result + 1;
            } elif (x > 10) {
                update result to result + 2;
            } else {
                update result to result + 3;
            };

            if (x < 10) {
                update result to result + 10;
            } elif (x < 20) {
                update result to result + 20;
            } else {
                update result to result + 30;
            };

            result;
        `,
        finalOutput: [22]
    },

    // A failed first conditional must not prevent
    // a subsequent independent conditional from executing.
    {
        id: 76,
        source: `
            let x = 5;
            let result = 0;

            if (x > 10) {
                update result to 100;
            };

            if (x < 10) {
                update result to 200;
            };

            result;
        `,
        finalOutput: [200]
    },

    // ==========================================
    // 15. AND OPERATOR
    // ==========================================

    // Both conditions are true.
    {
        id: 77,
        source: `
            let age = 21;
            let score = 85;
            let result = 0;

            if (age >= 18 and score >= 70) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [100]
    },

    // First condition true, second false.
    {
        id: 78,
        source: `
            let age = 21;
            let score = 60;
            let result = 0;

            if (age >= 18 and score >= 70) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [200]
    },

    // First condition false, second true.
    {
        id: 79,
        source: `
            let age = 16;
            let score = 90;
            let result = 0;

            if (age >= 18 and score >= 70) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [200]
    },

    // Both conditions false.
    {
        id: 80,
        source: `
            let age = 16;
            let score = 40;
            let result = 0;

            if (age >= 18 and score >= 70) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [200]
    },

    // ==========================================
    // 16. OR OPERATOR
    // ==========================================

    // Both conditions false.
    {
        id: 81,
        source: `
            let score = 30;
            let attendance = 40;
            let result = 0;

            if (score >= 70 or attendance >= 80) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [200]
    },

    // First condition true, second false.
    {
        id: 82,
        source: `
            let score = 90;
            let attendance = 40;
            let result = 0;

            if (score >= 70 or attendance >= 80) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [100]
    },

    // First condition false, second true.
    {
        id: 83,
        source: `
            let score = 40;
            let attendance = 90;
            let result = 0;

            if (score >= 70 or attendance >= 80) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [100]
    },

    // Both conditions true.
    {
        id: 84,
        source: `
            let score = 90;
            let attendance = 95;
            let result = 0;

            if (score >= 70 or attendance >= 80) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [100]
    },

    // ==========================================
    // 17. NOT OPERATOR
    // ==========================================

    // NOT false = true.
    {
        id: 85,
        source: `
            let balance = 300;
            let result = 0;

            if (not balance < 300) {
                update result to 40;
            } else {
                update result to 20;
            };

            result;
        `,
        finalOutput: [40]
    },

    // NOT true = false.
    {
        id: 86,
        source: `
            let balance = 200;
            let result = 0;

            if (not balance < 300) {
                update result to 40;
            } else {
                update result to 20;
            };

            result;
        `,
        finalOutput: [20]
    },

    // NOT applied to an equality comparison.
    {
        id: 87,
        source: `
            let x = 5;
            let result = 0;

            if (not x == 10) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [100]
    },

    // NOT applied to a true equality comparison.
    {
        id: 88,
        source: `
            let x = 10;
            let result = 0;

            if (not x == 10) {
                update result to 100;
            } else {
                update result to 200;
            };

            result;
        `,
        finalOutput: [200]
    },

    // ==========================================
    // 18. COMBINING LOGICAL OPERATORS
    // ==========================================

    // AND + OR with explicit grouping.
    //TODO: 
    // {
    //     id: 89,
    //     source: `
    //         let age = 16;
    //         let score = 80;
    //         let attendance = 95;
    //         let result = 0;

    //         if ((age >= 18 and score >= 70) or attendance >= 90) {
    //             update result to 100;
    //         } else {
    //             update result to 200;
    //         };

    //         result;
    //     `,
    //     finalOutput: [100]
    // },

    // AND + OR with a different grouping.
    //TODO: 
    // {
    //     id: 90,
    //     source: `
    //         let age = 16;
    //         let score = 80;
    //         let attendance = 95;
    //         let result = 0;

    //         if (age >= 18 and (score >= 70 or attendance >= 90)) {
    //             update result to 100;
    //         } else {
    //             update result to 200;
    //         };

    //         result;
    //     `,
    //     finalOutput: [200]
    // },

    // NOT + AND.
    //TODO:
    // {
    //     id: 91,
    //     source: `
    //         let age = 21;
    //         let score = 80;
    //         let result = 0;

    //         if (not age < 18 and score >= 70) {
    //             update result to 100;
    //         } else {
    //             update result to 200;
    //         };

    //         result;
    //     `,
    //     finalOutput: [100]
    // },

    // NOT + OR.
    //TODO: 
    // {
    //     id: 92,
    //     source: `
    //         let age = 16;
    //         let score = 40;
    //         let result = 0;

    //         if (not (age >= 18 or score >= 70)) {
    //             update result to 100;
    //         } else {
    //             update result to 200;
    //         };

    //         result;
    //     `,
    //     finalOutput: [100]
    // },

    // AND + OR + NOT together.
    //TODO: 
    // {
    //     id: 93,
    //     source: `
    //         let age = 21;
    //         let score = 40;
    //         let attendance = 90;
    //         let result = 0;

    //         if (not (age < 18) and (score >= 70 or attendance >= 80)) {
    //             update result to 100;
    //         } else {
    //             update result to 200;
    //         };

    //         result;
    //     `,
    //     finalOutput: [100]
    // },

    // ==========================================
    // 19. LOGICAL OPERATORS WITH MULTIPLE BLOCKS
    // ==========================================

    // Independent conditional blocks with different
    // logical operators.
    {
        id: 94,
        source: `
            let age = 21;
            let score = 85;
            let attendance = 90;
            let result = 0;

            if (age >= 18 and score >= 70) {
                update result to result + 10;
            };

            if (attendance >= 90 or score >= 95) {
                update result to result + 20;
            };

            if (not score < 50) {
                update result to result + 30;
            };

            result;
        `,
        finalOutput: [60]
    },

    // Multiple independent if/elif chains using
    // logical conditions.
    {
        id: 95,
        source: `
            let age = 20;
            let score = 75;
            let attendance = 85;
            let result = 0;

            if (age >= 18 and score >= 80) {
                update result to 1;
            } elif (age >= 18 and score >= 70) {
                update result to 2;
            } else {
                update result to 3;
            };

            if (attendance >= 90 or score >= 70) {
                update result to result + 10;
            } elif (attendance >= 70) {
                update result to result + 20;
            } else {
                update result to result + 30;
            };

            result;
        `,
        finalOutput: [12]
    },

    // ==========================================
    // 20. LOGICAL OPERATORS INSIDE NESTED BLOCKS
    // ==========================================
    //TODO: 
    // {
    //     id: 96,
    //     source: `
    //         let age = 25;
    //         let score = 90;
    //         let attendance = 95;
    //         let result = 0;

    //         if (age >= 18) {
    //             if (score >= 80 and attendance >= 90) {
    //                 update result to 100;
    //             } else {
    //                 update result to 200;
    //             };
    //         } else {
    //             update result to 300;
    //         };

    //         result;
    //     `,
    //     finalOutput: [100]
    // },
    //TODO: 
    // {
    //     id: 97,
    //     source: `
    //         let age = 25;
    //         let score = 60;
    //         let attendance = 95;
    //         let result = 0;

    //         if (age >= 18) {
    //             if (score >= 80 and attendance >= 90) {
    //                 update result to 100;
    //             } elif (score >= 50 or attendance >= 90) {
    //                 update result to 200;
    //             } else {
    //                 update result to 300;
    //             };
    //         } else {
    //             update result to 400;
    //         };

    //         result;
    //     `,
    //     finalOutput: [200]
    // },
    //TODO: 

    // {
    //     id: 98,
    //     source: `
    //         let age = 16;
    //         let score = 90;
    //         let attendance = 95;
    //         let result = 0;

    //         if (age >= 18 and score >= 70) {
    //             update result to 100;
    //         } elif (not age >= 18 and attendance >= 90) {
    //             update result to 200;
    //         } else {
    //             update result to 300;
    //         };

    //         result;
    //     `,
    //     finalOutput: [200]
    // },

    // ==========================================
    // 21. LOGICAL OPERATOR BOUNDARY CONDITIONS
    // ==========================================

    // AND: equality at both boundaries.
    {
        id: 99,
        source: `
            let age = 18;
            let score = 70;
            let result = 0;

            if (age >= 18 and score >= 70) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [1]
    },

    // AND: one value falls just below its boundary.
    {
        id: 100,
        source: `
            let age = 18;
            let score = 69;
            let result = 0;

            if (age >= 18 and score >= 70) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [2]
    },

    // OR: both values are exactly at their boundaries.
    {
        id: 101,
        source: `
            let score = 70;
            let attendance = 80;
            let result = 0;

            if (score >= 70 or attendance >= 80) {
                update result to 1;
            } else {
                update result to 2;
            };

            result;
        `,
        finalOutput: [1]
    },

    // NOT: negation of a compound expression.
    //TODO: 
    // {
    //     id: 102,
    //     source: `
    //         let age = 16;
    //         let score = 60;
    //         let result = 0;

    //         if (not (age >= 18 and score >= 70)) {
    //             update result to 1;
    //         } else {
    //             update result to 2;
    //         };

    //         result;
    //     `,
    //     finalOutput: [1]
    // },

    // ==========================================
    // 22. LOGICAL EXPRESSION PRECEDENCE
    // Assuming standard precedence: NOT > AND > OR.
    // ==========================================

    // AND must be evaluated before OR.
    //TODO: 
    // {
    //     id: 103,
    //     source: `
    //         let a = 0;
    //         let b = 1;
    //         let c = 1;
    //         let result = 0;

    //         if (a = 1 or b = 1 and c = 1) {
    //             update result to 100;
    //         } else {
    //             update result to 200;
    //         };

    //         result;
    //     `,
    //     finalOutput: [100]
    // },

    // // Parentheses must override normal precedence.
    // {
    //     id: 104,
    //     source: `
    //         let a = 0;
    //         let b = 1;
    //         let c = 0;
    //         let result = 0;

    //         if ((a = 1 or b = 1) and c = 1) {
    //             update result to 100;
    //         } else {
    //             update result to 200;
    //         };

    //         result;
    //     `,
    //     finalOutput: [200]
    // },

      // ==========================================
    // 23. ADDITIONAL NESTED CONDITIONAL TESTS
    // ==========================================

    // 105. Nested conditional inside an elif branch.
    {
        id: 105,
        source: `
            let score = 65;
            let attendance = 90;
            let result = 0;

            if (score >= 80) {
                update result to 1;
            } elif (score >= 50) {
                if (attendance >= 80) {
                    update result to 2;
                } else {
                    update result to 3;
                };
            } else {
                update result to 4;
            };

            result;
        `,
        finalOutput: [2]
    },

    // 106. Nested conditional inside an else branch.
    {
        id: 106,
        source: `
            let score = 30;
            let attendance = 85;
            let result = 0;

            if (score >= 80) {
                update result to 1;
            } else {
                if (attendance >= 80) {
                    update result to 2;
                } else {
                    update result to 3;
                };
            };

            result;
        `,
        finalOutput: [2]
    },

    // 107. Nested conditional followed by an independent
    // conditional block.
    {
        id: 107,
        source: `
            let age = 25;
            let score = 90;
            let result = 0;

            if (age >= 18) {
                if (score >= 80) {
                    update result to 10;
                } else {
                    update result to 20;
                };
            } else {
                update result to 30;
            };

            if (score >= 90) {
                update result to result + 100;
            } else {
                update result to result + 200;
            };

            result;
        `,
        finalOutput: [110]
    },

    // 108. Multiple nested elif branches.
    {
        id: 108,
        source: `
            let score = 65;
            let attendance = 75;
            let result = 0;

            if (score >= 80) {
                update result to 1;
            } elif (score >= 60) {
                if (attendance >= 90) {
                    update result to 2;
                } elif (attendance >= 70) {
                    update result to 3;
                } else {
                    update result to 4;
                };
            } elif (score >= 40) {
                update result to 5;
            } else {
                update result to 6;
            };

            result;
        `,
        finalOutput: [3]
    },
];


export const testCases = [...baseline, ...logicalTestCases]

