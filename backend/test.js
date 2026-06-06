import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import axios from 'axios';

async function runTests() {
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  
  process.env.MONGO_URI = uri;
  process.env.PORT = 5001; // Avoid conflict if 5000 is used
  
  // Import server to start it
  const { default: app } = await import('./server.js');
  
  // Wait a second for server to start
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  try {
    console.log('--- Testing Registration ---');
    const registerRes = await axios.post('http://localhost:5001/api/auth/register', {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });
    console.log('Registration successful:', registerRes.data.email);
    
    const token = registerRes.data.token;
    
    console.log('\n--- Testing Login ---');
    const loginRes = await axios.post('http://localhost:5001/api/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    console.log('Login successful:', loginRes.data.email);
    
    console.log('\n--- Testing Protected Route (Profile) ---');
    const profileRes = await axios.get('http://localhost:5001/api/auth/profile', {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Profile fetched:', profileRes.data.name);

    console.log('\nAll Phase 1 tests passed successfully!');
  } catch (err) {
    console.error('Test failed:', err.response ? err.response.data : err.message);
  } finally {
    console.log('\nCleaning up...');
    await mongoose.disconnect();
    await mongod.stop();
    process.exit(0);
  }
}

runTests();
