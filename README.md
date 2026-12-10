# Binotify REST

## Related Projects

Part of the Binotify system, together with Binotify App (PHP), Binotify Premium App (React), Binotify SOAP (Java) and Binotify Config (Docker Compose).

## Deskripsi Web Service

Repository ini menyediakan service yang mengimplementasikan rest untuk Binotify Premium dan Binotify App. Service ini menggunakan pola request-response dalam berinteraksi yang memanfaatkan protokol HTTP.
<br>
<br>

## Skema Basis Data

<br>
<p align="center">
<img src = "./assets/skemabasisdata.jpg"/>
<p>

<br>

## Endpoint

- POST http://{rest_url}/admin/login
- POST http://{rest_url}/admin/register
- POST http://{rest_url}/premium/song/create
- GET hhtp://{rest_url}/premium/song/read
- PATCH http://{rest_url}/premium/song/update/:songId
- DELETE http://{rest_url}/premium/song/delete/:songId
- GET http://{rest_url}/public/song/:subscriber_id
- GET http://{rest_url}/public/penyanyi
- GET http://{rest_url}/public/admin/email
- GET http://{rest_url}/admin/subscription
- PUT http://{rest_url}/admin/subscription/:creator_id/:subscriber_id/accept
- PUT http://{rest_url}/admin/subscription/:creator_id/:subscriber_id/reject

<br>

## Response API

```
{
    isError: "",
    message: "",
    data:{}.
}
```

<br>

## Contributions

| Name | Student ID | Contributions |
| --- | --- | --- |
| Angelica Winasta Sinisuka | 13520097 | Authentication (login/register, JWT, auth middleware); create/update/delete premium songs; subscription requests; artist list with Redis caching; subscribed-songs endpoint; input validation (Zod) and error handling |
| Rifqi Naufal Abdjul | 13520062 | Project setup; Docker setup (database init, Redis, environment); create/update/delete premium songs; subscription API integration with the SOAP service; admin email route; self-authorization with tokens; subscribed-songs endpoint; artist list with Redis caching; refactoring of routes, controllers and middleware |
| Christine Hutabarat | 13520005 | Database setup with Prisma |
