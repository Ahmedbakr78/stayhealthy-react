$ curl -i -X POST http://localhost:5000/login -H "Content-Type: application/json" -d "{\\"email\\":\\"ahmed@example.com\\",\\"password\\":\\"secret123\\"}"
HTTP/1.1 200 OK
Content-Type: application/json
Date: Sat, 19 Dec 2026 19:35:48 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

{"message":"Login successful.","token":"demo-token-1797708948340","user":{"name":"Ahmed Abobakr","email":"ahmed@example.com"}}
