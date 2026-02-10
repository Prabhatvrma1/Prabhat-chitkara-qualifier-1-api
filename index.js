require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || "user@chitkara.edu.in";

const getFibonacci = (n) => {
    if (typeof n !== 'number' || n <= 0) return [];
    if (n === 1) return [0];
    const seq = [0, 1];
    while (seq.length < n) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
};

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

const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
const lcm = (a, b) => (a * b) / gcd(a, b);

const getLCM = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    let res = arr[0];
    for (let i = 1; i < arr.length; i++) {
        res = lcm(res, arr[i]);
    }
    return res;
};

const getHCF = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    let res = arr[0];
    for (let i = 1; i < arr.length; i++) {
        res = gcd(res, arr[i]);
    }
    return res;
};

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
        return response.text().trim();
    } catch (error) {
        console.error("AI Error:", error.message || error);
        return "Error: Failed to fetch AI response.";
    }
};

app.get('/health', (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL
    });
});

app.post('/bfhl', async (req, res) => {
    try {
        const body = req.body;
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
        let data = null;

        if (key === 'fibonacci') {
            const n = parseInt(body.fibonacci);
            if (isNaN(n) || n < 0) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    message: "Invalid input for fibonacci. Must be a non-negative integer."
                });
            }
            data = getFibonacci(n);
        } else if (key === 'prime') {
            if (!Array.isArray(body.prime)) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    message: "Invalid input for prime. Must be an array."
                });
            }
            data = getPrimes(body.prime);
        } else if (key === 'lcm') {
            if (!Array.isArray(body.lcm)) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    message: "Invalid input for lcm. Must be an array."
                });
            }
            if (body.lcm.length === 0) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    message: "Invalid input for lcm. Array cannot be empty."
                });
            }
            data = getLCM(body.lcm);
        } else if (key === 'hcf') {
            if (!Array.isArray(body.hcf)) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    message: "Invalid input for hcf. Must be an array."
                });
            }
            if (body.hcf.length === 0) {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    message: "Invalid input for hcf. Array cannot be empty."
                });
            }
            data = getHCF(body.hcf);
        } else if (key === 'AI') {
            if (typeof body.AI !== 'string') {
                return res.status(400).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    message: "Invalid input for AI. Must be a string."
                });
            }
            data = await getAIResponse(body.AI);
        }

        res.status(200).json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: data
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

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
