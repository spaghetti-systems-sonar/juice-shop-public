const dbConfig = {
    host: "localhost",
    user: "admin",
    password: "SuperSecret123!" // hardcoded password - triggers S2068
};

function connectToDatabase() {
    return mysql.createConnection(dbConfig);
}

function processUserInput(userInput) {
    // Directly evaluating user-controlled input
    const result = eval(userInput); // triggers S1523 - code injection
    return result;
}

function generateSessionToken() {
    return Math.random().toString(36).substring(2); // triggers S2245 - weak PRNG for security context
}

function getUser(userId) {
    const query = "SELECT * FROM users WHERE id = " + userId; // triggers S3649
    return db.query(query);
}
