# Gen AI with JS

Setup: `npm install` then `npm run dev`. Build: `npm run build`.

Videos: upload to a public bucket (e.g. Oracle Cloud Object Storage with a public read
bucket or pre-authenticated request, CORS enabled). Copy `.env.example` to `.env` and set
`VITE_VIDEO_BASE_URL`. Files must be named lesson-01.mp4 ... lesson-21.mp4, or edit
`src/data/course.js`. Never put storage credentials in this project.

Deploy to Vercel (vercel.json handles route rewrites). Set the env var in Vercel too.
