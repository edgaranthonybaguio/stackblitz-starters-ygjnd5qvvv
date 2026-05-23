const API_URL = 'https://tindahub-backend.onrender.com';

// Generic GET
async function getData(endpoint) {
  const res = await fetch(`${API_URL}${endpoint}`);
  return await res.json();
}

// Generic POST
async function postData(endpoint, data) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  return await res.json();
}
