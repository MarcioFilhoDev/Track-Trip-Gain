# Backend API Reference

This document describes the routes currently registered in the Track Trip Gain backend, the expected request data, and authentication requirements.

## Overview

- Routes are mounted directly on the server, without a global prefix.
- The server accepts JSON request bodies (`Content-Type: application/json`).
- Authenticated routes expect the `Authorization: Bearer <token>` header.
- Required fields must be included in the request body.
- If request-body validation fails, the API responds with `400` and a list of invalid-field details.

## Routes

### Create a user

`POST /users`

- **Authentication:** not required.
- **JSON body:**

```json
{
  "name": "User name",
  "email": "user@example.com",
  "password": "password"
}
```

- `name`: string.
- `email`: valid email address.
- `password`: string.
- **Success:** `201 Created`; returns `id`, `name`, `email`, and `created_at`. The password is not returned.
- **Known error:** `409 Conflict` if the email address is already registered.

### Log in

`POST /users/login`

- **Authentication:** not required.
- **JSON body:**

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

- **Success:** `201 Created`; returns `id`, `name`, `email`, and `token`.
- **Known error:** `409 Conflict` if the email and password do not match.
- **Note:** if the email address does not exist, the service reports this case, but the controller does not handle it specifically and responds with `500 Internal Server Error`.

### Create a vehicle

`POST /vehicles`

- **Authentication:** required.
- **JSON body:**

```json
{
  "description": "Cargo vehicle",
  "plate": "ABC1D23"
}
```

- `description`: 3 to 20 characters.
- `plate`: exactly 7 characters. The API converts the plate to uppercase.
- The user associated with the vehicle is identified from the token; do not send `userId`.
- **Success:** `201 Created`; returns `id`, `plate`, and `created_at`.
- **Known error:** `409 Conflict` if the plate is already registered.

### Edit a vehicle

`PUT /vehicles`

- **Authentication:** required.
- **JSON body:**

```json
{
  "description": "New description",
  "plate": "ABC1D23"
}
```

- `description`: 3 to 20 characters.
- `plate`: exactly 7 characters; the API converts it to uppercase.
- The plate identifies a vehicle owned by the authenticated user. The current endpoint only changes the description.
- **Success:** `201 Created`; returns `id`, `description`, and `plate`.
- **Known error:** `409 Conflict` if the vehicle cannot be updated or does not match the specified user and plate.

### Delete a vehicle

`DELETE /vehicles`

- **Authentication:** required.
- **JSON body:**

```json
{
  "plate": "ABC1D23"
}
```

- `plate`: the plate of a vehicle owned by the authenticated user.
- **Success:** `201 Created`; returns `{"message":"Veículo deletado."}`. The response message is currently in Portuguese.
- **Known error:** `409 Conflict` if an error occurs while deleting the vehicle.

### Create a trip

`POST /trips`

- **Authentication:** required.
- **JSON body:**

```json
{
  "vehicleId": "vehicle-id",
  "distance": 120,
  "distancePrice": 500,
  "weight": 10,
  "tripDate": "2026-12-08T10:00:00.000Z",
  "discountFuel": false
}
```

- `vehicleId`: non-empty string.
- `distance`, `distancePrice`, and `weight`: integers greater than or equal to 1.
- According to the trip data model, `distance` is measured in kilometers, `distancePrice` in cents per kilometer, and `weight` in tons.
- `tripDate`: date and time in ISO 8601 format, for example `2026-12-08T10:00:00.000Z`.
- `discountFuel`: boolean.
- `grossPrice`: calculated as `distance * distancePrice * weight`, in cents.
- `finalPrice`: initially equal to `grossPrice`. Because the request does not include refills, no amount is subtracted during creation, even when `discountFuel` is `true`.
- The vehicle must belong to the authenticated user.
- **Success:** `201 Created`; returns `id`, `vehicleId`, `distance`, `distancePrice`, `weight`, `grossPrice`, `finalPrice`, `tripDate`, and `discountFuel`.
- **Known errors:** `404 Not Found` if the vehicle does not exist for the authenticated user; `400 Bad Request` if the calculated price exceeds the supported limit; `500 Internal Server Error` if the trip cannot be saved.

## Common error responses

### Validation failure

Status: `400 Bad Request`:

```json
{
  "error": "Erro de validacão",
  "details": [
    {
      "field": "field",
      "message": "Description of the problem"
    }
  ]
}
```

The `error` value shown above is the current Portuguese API response.

### Authentication failure

Protected routes respond with `401 Unauthorized` if the token is missing or invalid. Send the token obtained during login as follows:

```http
Authorization: Bearer <token>
```

