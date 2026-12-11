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

### Reset the authenticated user's password

`PUT /me/resetpassword`

- **Authentication:** required.
- **JSON body:**

```json
{
  "newPassword": "new-password"
}
```

- `newPassword`: string between 6 and 20 characters.
- The user is identified from the authentication token.
- **Success:** `201 Created`; returns `{"message":"Senha alterada com sucesso."}`.
- **Known errors:** `409 Conflict` if the password cannot be changed or if the new password matches the previous password.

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

### List vehicles

`GET /vehicles`

- **Authentication:** required.
- The returned vehicles belong only to the authenticated user.
- **Success:** `200 OK`; returns a list of vehicles with `id`, `plate`, `description`, and `created_at`.
- **Known error:** `400 Bad Request` if vehicles cannot be listed.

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
- `discountFuel`: optional boolean.
- `grossPrice`: calculated as `distance * distancePrice * weight`, in cents.
- `finalPrice`: initially equal to `grossPrice`. If `discountFuel` is `true`, registered refills are subtracted by the create-refill endpoint.
- The vehicle must belong to the authenticated user.
- **Success:** `201 Created`; returns `id`, `vehicleId`, `distance`, `distancePrice`, `weight`, `grossPrice`, `finalPrice`, `tripDate`, and `discountFuel`.
- **Known errors:** `404 Not Found` if the vehicle does not exist for the authenticated user; `400 Bad Request` if the calculated price exceeds the supported limit; `500 Internal Server Error` if the trip cannot be saved.

### Edit a trip

`PUT /trips/:tripId`

- **Authentication:** required.
- **Path parameter:** `tripId` is the ID of the trip to update.
- **JSON body:** all fields are optional:

```json
{
  "newVehicleId": "vehicle-id",
  "newDistance": 120,
  "newDistancePrice": 500,
  "newWeight": 10,
  "newTripDate": "2026-12-08T10:00:00.000Z",
  "newDiscountFuel": false
}
```

- `newVehicleId`: non-empty string.
- `newDistance`, `newDistancePrice`, and `newWeight`: numbers greater than or equal to 1.
- `newTripDate`: date and time string.
- `newDiscountFuel`: boolean.
- When trip values are changed, the service recalculates `grossPrice` from distance, distance price, and weight. `finalPrice` is recalculated as `grossPrice` minus the stored final prices of all refills.
- **Success:** `200 OK`; returns `{"message":"Viagem atualizada.","tripUpdated":{...}}`.
- **Known errors:** `401 Unauthorized` if the trip does not belong to the authenticated user or does not exist; `500 Internal Server Error` for unexpected update failures.

### List trips

`GET /trips`

- **Authentication:** required.
- The returned trips belong only to the authenticated user.
- **Success:** `200 OK`; returns a list containing trip IDs, dates, gross and final prices, vehicle details, weight, and the associated refill details.
- **Known error:** `400 Bad Request` if trips cannot be listed.

### Delete a trip

`DELETE /trips/:tripId`

- **Authentication:** required.
- **Path parameter:** `tripId` is the ID of the trip to delete.
- **JSON body:** none.
- The trip must belong to the authenticated user.
- Deleting a trip also removes its associated refills through the database cascade.
- **Success:** `200 OK`; returns `{"message":"Viagem deletada."}`.
- **Known errors:** `401 Unauthorized` if the trip does not belong to the authenticated user or cannot be deleted by the user; `500 Internal Server Error` for unexpected failures.

### Register a refill for a trip

`POST /trips/:tripId/refills`

- **Authentication:** required.
- **Path parameter:** `tripId` is the ID of the trip to which this refill belongs.
- **JSON body:**

```json
{
  "fuelUsed": "DIESEL",
  "totalLiters": 35.5,
  "fuelPrice": 599
}
```

- `fuelUsed`: `DIESEL`, `GASOLINE`, or `ETHANOL`; optional and defaults to `DIESEL`.
- `totalLiters`: number greater than zero, with up to 2 decimal places.
- `fuelPrice`: positive integer price per liter. The database model documents this value in cents.
- The refill's `vehicleId` is taken from the trip; do not send `vehicleId` or `tripId` in the body.
- The current implementation calculates the refill's `finalPrice` as `totalLiters * (fuelPrice / 100)` and subtracts that value from the trip's `finalPrice`. It also sets the trip's `discountFuel` to `true`.
- No rounding is applied to the calculated refill price, although the database stores `finalPrice` as an integer. Inputs whose calculation produces a fractional value may fail to save.
- Saving the refill and updating the trip price are performed in one transaction.
- **Success:** `201 Created`; returns the new refill ID:

```json
{
  "id": "refill-id"
}
```

- **Known errors:** `400 Bad Request` if request validation fails; `404 Not Found` if the trip does not exist or is not owned by the authenticated user; `500 Internal Server Error` if the refill or price update fails.

### Delete a refill from a trip

`DELETE /trips/:tripId/refills/:refillId`

- **Authentication:** required.
- **Path parameters:** `tripId` is the trip ID; `refillId` is the refill ID to remove.
- **JSON body:** none.
- The refill must belong to the specified trip, and the trip must belong to the authenticated user.
- On deletion, the service adds the refill's stored `finalPrice` back to the trip's `finalPrice`. It sets `discountFuel` to `false` when no refills remain.
- **Success:** `201 Created`; returns `{"message":"Abastecimento deletado com sucesso."}`. The response message is currently in Portuguese.
- **Known error:** `409 Conflict` if the refill is not found or an error occurs while updating the trip or deleting the refill.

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

