const axios = require('axios');

const testRegistration = async () => {
    try {
        const response = await axios.post('http://localhost:5000/api/users', {
            name: 'Test Debug',
            email: `debug_${Date.now()}@example.com`,
            password: 'password123',
            phoneNumber: '0777123456',
            role: 'user'
        });
        console.log('SUCCESS:', response.data);
    } catch (error) {
        if (error.response) {
            console.log('ERROR STATUS:', error.response.status);
            console.log('ERROR DATA:', error.response.data);
        } else {
            console.log('ERROR MESSAGE:', error.message);
        }
    }
};

testRegistration();
