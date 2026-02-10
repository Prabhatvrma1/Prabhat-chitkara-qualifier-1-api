require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Constants
const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || "user@chitkara.edu.in";

// --- Helper Functions ---

// 1. Fibonacci Series
const getFibonacci = (n) => {
    if (typeof n !== 'number' || n <= 0) return [];
    if (n === 1) return [0];
    const sequence = [0, 1];
    while (sequence.length < n) {
        const next = sequence[sequence.length - 1] + sequence[sequence.length - 2];
        sequence.push(next);
    }
    return sequence;
};

// 2. Prime Numbers
const isPrime = (num) => {
    if (typeof num !== 'number' || num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
};
const getPrimes = (arr) => {
    if (!Array.isArray(arr)) return [];
    return arr.filter(num => typeof num === 'number' && Number.isInteger(num) && isPrime(num));
};

// 3. LCM
const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
const lcm = (a, b) => (a * b) / gcd(a, b);
const getLCM = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = lcm(result, arr[i]);
    }
    return result;
};

// 4. HCF (GCD)
const getHCF = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = gcd(result, arr[i]);
    }
    return result;
};

// 5. AI Response
const getAIResponse = async (query) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            return "Error: GEMINI_API_KEY is not set.";
        }
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY.trim());
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `Answer the following question in a single word only. Question: ${query}`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        return text.trim();
    } catch (error) {
        console.error("AI Error Details:", JSON.stringify(error, null, 2));
        console.error("AI Error Message:", error.message);
        return "Error: Failed to fetch AI response.";
    }
};

// --- Routes ---

// GET /health
app.get('/health', (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL
    });
});

// POST /bfhl
app.post('/bfhl', async (req, res) => {
    try {
        const body = req.body;

        // Strict Validation: Ensure exactly one functional key is present
        const validKeys = ["fibonacci", "prime", "lcm", "hcf", "AI"];
        const presentKeys = validKeys.filter(key => body[key] !== undefined);

        if (presentKeys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                message: "Invalid request. Request must contain exactly one of: fibonacci, prime, lcm, hcf, AI"
            });
        }

        const key = presentKeys[0];
        let responseData = null;

        if (key === 'fibonacci') {
            // Input: Integer
            const n = parseInt(body.fibonacci);
            if (isNaN(n) || n < 0) { // Added n < 0 check for strictness
                return res.status(400).json({ is_success: false, official_email: OFFICIAL_EMAIL, message: "Invalid input for fibonacci. Must be a non-negative integer." });
            }
            responseData = getFibonacci(n);
        } else if (key === 'prime') {
            // Input: Integer Array
            if (!Array.isArray(body.prime)) {
                return res.status(400).json({ is_success: false, official_email: OFFICIAL_EMAIL, message: "Invalid input for prime. Must be an array." });
            }
            responseData = getPrimes(body.prime);
        } else if (key === 'lcm') {
            // Input: Integer Array
            if (!Array.isArray(body.lcm)) {
                return res.status(400).json({ is_success: false, official_email: OFFICIAL_EMAIL, message: "Invalid input for lcm. Must be an array." });
            }
            responseData = getLCM(body.lcm);
        } else if (key === 'hcf') {
            // Input: Integer Array
            if (!Array.isArray(body.hcf)) {
                return res.status(400).json({ is_success: false, official_email: OFFICIAL_EMAIL, message: "Invalid input for hcf. Must be an array." });
            }
            responseData = getHCF(body.hcf);
        } else if (key === 'AI') {
            // Input: Question String
            if (typeof body.AI !== 'string') {
                return res.status(400).json({ is_success: false, official_email: OFFICIAL_EMAIL, message: "Invalid input for AI. Must be a string." });
            }
            responseData = await getAIResponse(body.AI);
        }

        res.status(200).json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: responseData
        });

    } catch (error) {
        console.error("Server Error:", error);
        res.status(500).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            message: "Internal Server Error"
        });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
