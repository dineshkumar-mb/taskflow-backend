const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const { OpenAI } = require('openai');
const fs = require('fs');

if (!process.env.NVIDIA_API_KEY) {
    console.error('Error: NVIDIA_API_KEY is not set in environment or backend/.env');
    process.exit(1);
}

const openai = new OpenAI({
    baseURL: 'https://integrate.api.nvidia.com/v1',
    apiKey: process.env.NVIDIA_API_KEY
});

async function test() {
    try {
        fs.writeFileSync('test.wav', 'dummy audio content');
        
        const response = await openai.audio.transcriptions.create({
            file: fs.createReadStream('test.wav'),
            model: 'nvidia/parakeet-ctc-0.6b', // Or whatever
        });
        console.log("Success:", response);
    } catch (e) {
        console.error("Error:", e.message);
    }
}
test();
