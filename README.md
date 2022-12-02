# Binotify REST

## Related Projects

- [Binotify Soap](https://gitlab.informatika.org/if3110-2022-k01-02-44/binotify-soap)
- [Binotify App](https://gitlab.informatika.org/if3110-2022-k01-02-44/binotify-app)
- [Binotify Premium App](https://gitlab.informatika.org/if3110-2022-k01-02-44/binotify-premium-app)
- [Binotify Config](https://gitlab.informatika.org/if3110-2022-k01-02-44/binotify-config)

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

## Pembagian Tugas

- Backend Binotify Premium Database: 13520005 13520062
- Backend Binotify Premium Fungsi Create, Update, Delete Song: 13520062 13520097
- Backend Binotify Premium Fungsi Authentikasi: 13520097
- Backend Binotify Premium Fungsi Request Subscription: 13520062 13520097
- Backend Binotify App Fungsi get Artists (cache) : 13520062 13520097
- Backend Binotify App Fungsi get Subscribed Songs : 13520062 13520097
- SOAP Fungsi get email admin: 13520062
