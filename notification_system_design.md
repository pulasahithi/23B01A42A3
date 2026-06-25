# Notification System Design

## Stage 2

### Database Choice

I chose PostgreSQL because:

- ACID compliant
- Reliable transactions
- Supports indexing
- Handles large datasets efficiently
- Suitable for notification systems

---

## Database Schema

### notifications

| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL PRIMARY KEY | Notification ID |
| type | VARCHAR(20) | Placement, Result, Event |
| message | TEXT | Notification message |
| is_read | BOOLEAN | Read/Unread status |
| created_at | TIMESTAMP | Creation timestamp |

### SQL

```sql
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    type VARCHAR(20) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Why PostgreSQL?

Advantages:

- Structured relational database
- ACID transactions
- High reliability
- Easy indexing
- Supports millions of records

---

## Problems when data grows

If notifications increase to millions:

- Slow queries
- Full table scans
- High memory usage
- Longer response time

---

## Solutions

- Add indexes
- Pagination (LIMIT/OFFSET)
- Connection Pooling
- Redis Cache
- Read Replicas
- Database Partitioning

---

## Sample SQL Queries

### Get All Notifications

```sql
SELECT *
FROM notifications
ORDER BY created_at DESC;
```

### Get Notification by ID

```sql
SELECT *
FROM notifications
WHERE id = 1;
```

### Create Notification

```sql
INSERT INTO notifications(type,message,is_read)
VALUES('Placement','Google Internship Open',false);
```

### Mark as Read

```sql
UPDATE notifications
SET is_read = true
WHERE id = 2;
```

### Delete Notification

```sql
DELETE FROM notifications
WHERE id = 3;
```
# Stage 3

## Query Analysis

Original Query

```sql
SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt ASC;
```

### Is this query accurate?

Yes, it fetches unread notifications for a student.

### Why is it slow?

- SELECT * fetches unnecessary columns.
- No index on studentID, is_read, or created_at.
- Sorting large datasets is expensive.
- Full table scan if indexes are missing.

### Optimized Query

```sql
SELECT id, type, message, created_at
FROM notifications
WHERE student_id = 1042
AND is_read = false
ORDER BY created_at DESC;
```

### Recommended Index

```sql
CREATE INDEX idx_student_read_created
ON notifications(student_id, is_read, created_at DESC);
```

### Complexity

Without Index:
O(n)

With Index:
O(log n)

### Should we add indexes on every column?

No.

Reasons:

- Increased storage usage
- Slower INSERT, UPDATE and DELETE
- Unnecessary indexes reduce performance

Only frequently searched columns should be indexed.

### Placement Notifications (Last 7 Days)

```sql
SELECT *
FROM notifications
WHERE type='Placement'
AND created_at >= NOW() - INTERVAL '7 days';
```
# Stage 4

## Performance Improvements

To reduce database load:

- Pagination using LIMIT and OFFSET
- Redis caching
- Connection Pooling
- Read Replicas
- Lazy Loading
- Fetch notifications only when required
- Background jobs for heavy processing

### Trade-offs

| Strategy | Advantage | Disadvantage |
|-----------|-----------|--------------|
| Pagination | Less DB load | Extra API calls |
| Cache | Faster response | Cache invalidation |
| Read Replica | Scalable | Replication delay |
| Pooling | Efficient DB usage | Configuration complexity |
# Stage 5

## Notify All Design

Sending 50,000 notifications synchronously is inefficient.

### Better Solution

HR
↓
REST API
↓
Message Queue (RabbitMQ / Kafka)
↓
Worker Services
↓
Email Service
↓
Notification Service
↓
PostgreSQL

### Advantages

- Asynchronous processing
- Retry on failures
- Faster API response
- Highly scalable
# Stage 6

## Priority Inbox

Priority is determined using:

Placement = 3

Result = 2

Event = 1

If two notifications have the same priority, the latest notification appears first.

### Priority Formula

Priority Score =
Weight + Recent Timestamp

### Example

| Type | Weight |
|------|--------|
| Placement | 3 |
| Result | 2 |
| Event | 1 |

### Algorithm

1. Assign weight based on notification type.
2. Sort by weight (descending).
3. If weights are equal, sort by created_at (descending).
4. Return top N notifications.

### Time Complexity

Sorting:
O(n log n)

Fetching Top 10:
O(10)
# Stage 7

## Frontend

Technology Used

- React
- Material UI
- Axios

Features

- Display all notifications
- Display priority notifications
- Filter by notification type
- Mark notification as read
- Responsive UI
- Error handling