# Concert Ticketing Backend

## Overview

This project is a backend system for a concert ticketing platform. It handles concurrent reservations and ensures that tickets cannot be double-sold.

---

## Quick Start

```bash
npm install
npm run dev
```

---

## API Endpoints

| Method | Endpoint         | Description                             |
| ------ | ---------------- | --------------------------------------- |
| GET    | /api/v1/concerts | Get all concerts with available tickets |
| POST   | /api/v1/reserve  | Reserve 1 ticket for 5 minutes          |
| POST   | /api/v1/purchase | Purchase a reserved ticket              |

---

## How Double-Selling is Prevented

* Each ticket is stored as a separate record
* Reservation is handled inside a **database transaction**
* A ticket is marked unavailable immediately when reserved
* If any step fails, the transaction is rolled back

This ensures that multiple users cannot reserve the same ticket.

---

## Concurrency Control

* Transactions are implemented using `QueryRunner`
* Reservation logic is atomic
* All operations rollback on failure

This guarantees data consistency under high concurrency.

---

## Indexing Strategy

### B-Tree Index on `concertId`

* Improves performance when querying tickets by concert
* Reduces lookup time complexity

### Partial Index on `status = 'PENDING'`

* Used for cleanup queries
* Only indexes active reservations
* More efficient than indexing all rows

---

## Why Partial Index is Better

A normal index includes all rows:

* PENDING
* COMPLETED

A partial index only includes:

```
status = 'PENDING'
```

This makes cleanup queries faster and reduces unnecessary scanning.

---

## EXPLAIN QUERY PLAN

```
SEARCH reservation USING INDEX idx_pending_reservations (status=?)
```

This confirms that the database uses the partial index instead of performing a full table scan.

---

## Cleanup Logic

* Expired reservations (older than 5 minutes) are released
* Tickets are marked available again
* Cleanup runs periodically

---

## AI Usage

### Benefits

* Helped with project setup and boilerplate code
* Assisted with TypeORM configuration

### Limitations

* Required manual verification for transaction logic
* Needed adjustments to meet assignment requirements

---

## Notes

* Migrations are used instead of `synchronize`
* SQLite is used as the database
* API is versioned with `/api/v1`
