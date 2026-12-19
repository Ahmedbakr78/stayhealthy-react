$ curl -X POST http://localhost:5000/login -H "Content-Type: application/json" -d "{\\"email\\":\\"ahmed@example.com\\",\\"password\\":\\"secret123\\"}"
{"message":"Login successful.","token":"demo-token-1797708655313","user":{"name":"Ahmed Abobakr","email":"ahmed@example.com"}}
