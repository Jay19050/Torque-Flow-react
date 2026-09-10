# Torque Flow — API server

Express 5 + Mongoose 9 server backing the Torque Flow client. See the
[root README](../README.md) for the project overview.

## Running

```bash
npm install
node index.js
```

Listens on `localhost:5000`. There is no `start` script, no watcher, and no
build step — `node index.js` is the whole thing. Restart manually after edits.

Connects to `mongodb://localhost:27017/`, database `Torque_Flow`. Both the URI
and the port are hardcoded in `index.js`; there is no environment
configuration.

`npm test` is the unmodified npm placeholder and exits with an error. The
backend has no test suite.

## Layout

```
index.js          Connection, middleware and every route
db/admin.js       admin_detail
db/user.js        user_detail
db/service_center.js  service_center_detail
db/type.js        type_info
```

All routes live in `index.js`. There are no controllers, no route modules and
no service layer.

## Models

Each model pins its collection name explicitly as the third argument to
`mongoose.model()`, so the collection names are exactly as listed — Mongoose
does not pluralise them.

**`admin_detail`** — `admin_id: Number`, `email_id: String`, `pwd: String`

**`user_detail`** — `user_id: Number`, `user_name: String`, `address: String`,
`city: String`, `mobile_no: String`, `email_id: String`, `pwd: String`

**`service_center_detail`** — `center_id: Number`, `center_name: String`,
`address: String`, `city: String`, `mobile_no: String`, `email_id: String`,
`pwd: String`

**`type_info`** — `type_id: Number`, `service_type: String`,
`description: String`, `price: String`

Note that `price` is a `String`, not a number, and `mobile_no` likewise.

There is no admin registration route — an `admin_detail` document must be
inserted directly for anyone to sign in as administrator.

## Endpoints

Every response is sent with `res.send()`. There are no status codes beyond the
Express defaults: failures are signalled by the shape of the body, not by the
HTTP status, so a rejected login and a successful one are both `200`.

### Accounts

| Method | Path | Body | Returns |
|---|---|---|---|
| `POST` | `/user_regis` | `name`, `add`, `city`, `mno`, `email`, `pwd` | The saved user, or `{ message: "Email Id Already Exists" }` |
| `POST` | `/service_center_regis` | `name`, `add`, `city`, `mno`, `email`, `pwd` | The saved centre, or `{ message: "Email Id Already Exists" }` |
| `POST` | `/user_login` | `email`, `pwd` | The matching document, or `{ message: "Check Your Email Id or password" }` |

`/user_login` is the single login route for all three roles. It tries
`admin_detail` first, then `service_center_detail`, then `user_detail`, and
returns the first match. The client distinguishes the role by which fields come
back — an admin document has `admin_id`, a centre has `center_id`, a user has
`user_id`.

### Service types

| Method | Path | Body / Params | Returns |
|---|---|---|---|
| `POST` | `/add_type` | `type`, `desc`, `price` | The saved type |
| `GET` | `/fetch_type` | — | All types |
| `GET` | `/fetch_single_type/:tid` | `tid` | One type |
| `POST` | `/update_type/:tid` | `type`, `desc`, `price` | Mongoose update result |
| `DELETE` | `/delete_type/:tid` | `tid` | Mongoose delete result |

### Service centres

| Method | Path | Body / Params | Returns |
|---|---|---|---|
| `GET` | `/fetch_servicecenter` | — | All centres |
| `GET` | `/fetch_single_servicecenter/:cid` | `cid` | One centre |
| `POST` | `/update_service_center` | `cid`, `name`, `add`, `city`, `mno`, `email`, `pwd` | Mongoose update result |
| `DELETE` | `/delete_center/:cid` | `cid` | Mongoose delete result |

Note the asymmetry: `/update_type/:tid` takes its id in the path, while
`/update_service_center` takes `cid` in the body.

`GET /` returns the string `Hello` and exists only as a liveness check.

## Identifiers

Ids are sequential integers maintained in application code, not `ObjectId`s.
Each create route queries for the highest existing id, adds one, and writes the
result:

```js
const result2 = await Type.find().sort({ type_id: -1 }).limit(1);
let tid = result2.length === 0 ? 1 : parseInt(result2[0].type_id) + 1;
```

This is not atomic. Two concurrent creates can read the same highest id and
write duplicates.

## Security

The server performs no authentication or authorisation. Every route is
reachable by any caller; the role restrictions exist only in the client. Both
`user_regis` and `service_center_regis` store `pwd` exactly as submitted, and
login compares it with an equality query — passwords are plaintext at rest and
in transit. Request bodies are not validated.

This is acceptable for local development and not for deployment.

## CORS

`app.use(cors())` is applied with no options, allowing any origin.
