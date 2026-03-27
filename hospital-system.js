// You are developing a system for a hospital to prioritize patients based on severity. Each patient has an ID, 
// a severity level (1–10 with 10 being most severe), and an arrival time (integer representing minutes since the start of the day). 
// The hospital wants to process patients in order of severity first, but if two patients have the same severity, 
// the one who arrived earlier should be treated first. Write a function that takes an array of patient records 
// and returns an array of patient IDs in the order they should be treated.

// EXAMPLE 1

// Input:
// [
//   {id: 'P1', severity: 3, arrivalTime: 10},
//   {id: 'P2', severity: 5, arrivalTime: 15},
//   {id: 'P3', severity: 5, arrivalTime: 5},
//   {id: 'P4', severity: 2, arrivalTime: 20}
// ]

// Output:
// ['P2', 'P3', 'P1', 'P4']

// Explanation:
// P2 and P3 both have severity 5, but P3 arrived earlier (at time 5 vs P2’s time 15), 
// so P3 would normally come first. However, the requirement is to sort by severity first, 
// so both P2 and P3 come before P1 (severity 3) and P4 (severity 2).

// EXAMPLE 2

// Input:
// [
//   {id: 'A1', severity: 8, arrivalTime: 25},
//   {id: 'A2', severity: 8, arrivalTime: 15},
//   {id: 'A3', severity: 10, arrivalTime: 30},
//   {id: 'A4', severity: 1, arrivalTime: 5}
// ]

// Output:
// ['A3', 'A2', 'A1', 'A4']

// Explanation:
// A3 has the highest severity (10)
