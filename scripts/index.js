const testScores = [88, 94, 76, 100, 82, 91]

for (let i = 0; i < testScores.length; i++) {
    console.log(testScores[i])
}

let totalPoints = 0

for (let i = 0; i < testScores.length; i++) {
    totalPoints += testScores[i]
}

const averageScore = totalPoints / testScores.length

console.log(`The class average is ${averageScore}%`)

let highestScore = 0

for (let i = 0; i < testScores.length; i++) {
    if (testScores[i] > highestScore) {
        highestScore = testScores[i]
    }
}

console.log(`The highest score was ${highestScore}`)