# Torque Flow v2

Fresh from-scratch rebuild. The v1 design is abandoned; only the API contract
survives. See `frontend/README.md` for the client and `backend/README.md`
(the backend's own doc, carried over unchanged) for the API reference.

```
Torque-Flow-v2/
├── backend/    Express + Mongoose API — byte-identical copy of v1, port 5000
└── frontend/   Fresh Create React App client — port 3000
```

There is no root `package.json`. `backend/` and `frontend/` install and run
independently.

## Running

You need Node.js and a local MongoDB server.

```bash
cd backend
npm install     # exact versions from the carried-over lockfile
node index.js   # http://localhost:5000, db Torque_Flow
```

```bash
cd frontend
npm install
npm start       # http://localhost:3000
```

## API contract (frozen from v1)

- `POST /user_regis`, `POST /service_center_regis`, `POST /user_login`
  (single login for all roles; role inferred from response shape:
  `admin_id` / `center_id` / `user_name`, stored in `localStorage`)
- Service types: `POST /add_type`, `GET /fetch_type`,
  `GET /fetch_single_type/:tid`, `POST /update_type/:tid`,
  `DELETE /delete_type/:tid`
- Service centres: `GET /fetch_servicecenter`,
  `GET /fetch_single_servicecenter/:cid`, `POST /update_service_center`
  (`cid` in body), `DELETE /delete_center/:cid`
- Ids are sequential integers minted in application code.
- Responses use `res.send()` with no status-code signalling.

## Carried-over limitations (unchanged, by decision)

Plaintext passwords, unauthenticated routes, hardcoded Mongo URI and port,
racy id generation, no server validation, no backend tests.
