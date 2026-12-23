# Sentinel Event Contract

Shared by the Handmade Haven emitter, the Sentinel Axon backend and the scenario harness. Where a prompt and this file disagree, this file wins. Do not edit it without the owner's approval; if it is wrong, say so in your report.

## 1. Transport

`POST {SENTINEL_API_URL}/v1/events`

Header: `Authorization: Bearer <application ingestion key>`

Body (existing EventCreate fields): `application_id`, `event_type`, `user_identifier`, `ip_address`, `user_agent`, `device_name` (always null), `location` (always null), `metadata` (object).

Responses: 201 accepted, 401 missing/invalid/revoked key, 422 invalid body.

The emitter is fire-and-forget. Telemetry failure must never change what the shop returns to its users.

## 2. Identity and source

- `user_identifier`: the Mongo user `_id` as a string when the user is known. Failed login for an unknown email: `unknown:` + first 16 hex chars of HMAC-SHA256(lowercased email, `SENTINEL_ID_SECRET`). No identity (public routes, invalid token): null.
  Why: every rule correlates by identifier. A raw email is personal data, and an identifier that changes between events breaks correlation.
- `metadata.user_label` (reserved metadata key, not in any per-event allowlist): first name only (trimmed, first whitespace-separated token, control characters removed, max 40 chars) attached after allowlist filtering when a real user id is present (never an email). Absent when empty, when `user_identifier` is `null`, or when `user_identifier` starts with `unknown:`.
- `ip_address`: `req.ip` with Express `trust proxy` set from env.
  Why: behind Render without it every event carries the proxy's address and every IP rule becomes meaningless.
- `user_agent`: request header, truncated to 256 chars.

## 3. Events and metadata allowlist

The emitter drops any metadata key not listed here. Why: filtering at the source is the only reliable privacy control; redacting at report time is too late. `role` is one of `buyer | seller | admin`, derived from the user's flags.

| event_type | Emitted from | metadata keys |
|---|---|---|
| LOGIN_SUCCESS | login success | role |
| LOGIN_FAILED | login failure | reason (`bad_password` \| `unknown_user`) |
| LOGOUT | logout endpoint (valid token only) | none |
| REGISTER | register | none |
| PROFILE_UPDATE | profile update | changed_fields (subset of `name`, `email`, `password`; never values) |
| ORDER_PLACED | order created | order_id, payment_method, items_count, items_total_client, items_total_server, first_order (bool), new_shipping_address (bool) |
| PAYMENT_SUCCESS | order marked paid | order_id, payment_method |
| ORDER_DELIVERED | order marked delivered | order_id, payment_method, actor_role |
| ROLE_CHANGE | admin user update, only when a role flag actually changed | target_user_id, changes (flag → {from, to}) |
| ADMIN_ACTION | admin deletes a user or a product | action (`delete_user` \| `delete_product`), target_id |
| DATA_EXPORT | admin lists all users or all orders | resource (`users` \| `orders`), record_count |
| AUTHZ_DENIED | auth guards and ownership checks | guard (`protect` \| `admin` \| `admin_or_seller` \| `ownership`), route, method, order_id (ownership only) |
| RATE_LIMITED | rate-limit handlers | limiter (`login` \| `contact`) |
| REVIEW_CREATED | product review | product_id, rating |
| CONTACT_SUBMITTED | contact form | none |

For ROLE_CHANGE the acting admin is the event's `user_identifier`; the affected user is in metadata. `route` means the route pattern (`baseUrl + route.path`), never the raw URL or query string.

## 4. Rules and scoring

All weights and thresholds live in one config module in Sentinel (`app/risk/rules.py`); changing a number means editing that file and its test. Points reflect how rarely a benign user triggers the pattern and how much damage follows if it is real.

**Single-event rules** (stateless; the sum for one event is stored as that event's `risk_points`):

| id | Condition | Points |
|---|---|---|
| S1 | LOGIN_FAILED | 3 |
| S2 | RATE_LIMITED | 10 |
| S3 | AUTHZ_DENIED, guard is not `ownership` | 8 |
| S4 | AUTHZ_DENIED, guard is `ownership` | 15 |
| S5 | PROFILE_UPDATE with `email` or `password` in changed_fields | 10 |
| S6 | ROLE_CHANGE | 40 |
| S7 | ADMIN_ACTION | 15 |
| S8 | DATA_EXPORT (25 when record_count >= 100) | 10 |
| S9 | ORDER_PLACED where items_total_client differs from items_total_server by more than 0.01 | 40 |

Every other event scores 0 on its own (LOGIN_SUCCESS, LOGOUT, REGISTER, PAYMENT_SUCCESS, ORDER_DELIVERED, REVIEW_CREATED, CONTACT_SUBMITTED, a clean ORDER_PLACED). They matter only through windowed rules.

**Windowed rules** (evaluated per application when the triggering event arrives). "Anomalous login" means W3 or W4 fired for that user.

| id | Condition | Points |
|---|---|---|
| W1 | >= 5 LOGIN_FAILED from one IP or for one user within 5 min (>= 15: 40 instead of 25) | 25 / 40 |
| W2 | LOGIN_FAILED for >= 5 distinct identifiers from one IP within 10 min | 35 |
| W3 | LOGIN_SUCCESS preceded by >= 5 LOGIN_FAILED for that user or from that IP within 10 min | 30 |
| W4 | LOGIN_SUCCESS from an IP never seen for that user in this application (needs at least one earlier event for the user) | 10 |
| W5 | S5 within 15 min after an anomalous login of the same user | 25 |
| W6 | S6 by a user with an anomalous login in the prior 30 min | 20 |
| W7 | DATA_EXPORT by a user with an anomalous login or W6 in the prior 30 min | 25 |
| W8 | COD ORDER_PLACED with first_order or new_shipping_address and items_total_server >= `COD_HIGH_VALUE_THRESHOLD` (default 5000): 15; by a user with an anomalous login in the prior 30 min: 30 | 15 / 30 |
| W9 | >= 3 AUTHZ_DENIED from one user or IP within 10 min (>= 3 distinct order_id with guard `ownership`: 35 instead of 25) | 25 / 35 |
| W10 | >= 5 REVIEW_CREATED by one user within 10 min, or >= 5 CONTACT_SUBMITTED from one IP within 10 min | 10 |

Implement everything except S2, W8 and W10 first; those three are last.

**Incident score** = min(100, sum of points of each distinct fired rule id in the incident). Counting a rule once stops 30 failed logins from inflating the score.

**Severity**: 0-30 LOW, 31-60 MEDIUM, 61-80 HIGH, 81-100 CRITICAL.

**Incident threshold**: score >= 40 (`INCIDENT_MIN_SCORE`). Below it events are stored and scored but no incident exists.

**One open incident per application and subject.** The subject is the primary actor: the user identifier for user-keyed rules, the source IP for IP-keyed rules; when both fire on the same events, they merge into the user's incident. Events within 60 min of the incident's last event join it; otherwise a new incident opens. Document the merge behavior you implement.

Expected outcomes the harness asserts:

| Scenario | Rules | Outcome |
|---|---|---|
| One wrong password | S1 | no incident |
| 20 failed logins, one IP | S1, W1 | incident, MEDIUM |
| 8 identifiers from one IP | S1, W1, W2 | incident, HIGH |
| 12 failures, success, password change | S1, W1, W3, W4, S5, W5 | incident, CRITICAL |
| ATO, then role change, then user list | above + S6, W6, S8, W7 | incident, CRITICAL |
| 6 other users' orders requested | S4, W9 | incident, MEDIUM |
| Order with client total below server total | S9 | incident, MEDIUM |
| Seller delivers another seller's order | S4 | no incident |
| One admin user listing | S8 | no incident |
