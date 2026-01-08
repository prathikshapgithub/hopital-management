// Test script for support ticket creation
const testData = {
  subject: "Test Support Ticket",
  description: "This is a test support ticket created via API",
  userEmail: "student@example.com",
  userName: "Test Student",
  userType: "student",
  category: "General",
  priority: "Medium"
};

fetch('http://localhost:5173/api/support-tickets', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(testData)
})
.then(response => response.json())
.then(data => {
  console.log('Success:', data);
})
.catch((error) => {
  console.error('Error:', error);
}); 