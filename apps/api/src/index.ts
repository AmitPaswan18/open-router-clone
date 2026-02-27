import 'dotenv/config';
import app from './app';

const PORT = process.env.PORT ?? 8000;

app.listen(PORT, () => {
    console.log(`\n🚀 API server running on http://localhost:${PORT}`);
    console.log(`   Environment: ${process.env.NODE_ENV ?? 'development'}\n`);
});
