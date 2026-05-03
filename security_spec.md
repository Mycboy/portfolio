# Security Specification - Portfolio Contact Form

## Data Invariants
1. A contact message must have a sender name, email, and content.
2. The submission timestamp must be exactly the server time (`request.time`).
3. Messages are write-only for the public; no one can read or list them except via the Firebase Console (Admin).

## The Dirty Dozen (Attack Vectors)
1. **The Ghost Field**: Attempting to add `isAdmin: true` to the message payload.
2. **The Time Warp**: Providing a client-side timestamp to hide the actual submission time.
3. **The Data Injection**: Sending a 1MB string as the name.
4. **The Identity Theft**: Attempting to read someone else's submitted message.
5. **The Bulk Scraper**: Attempting to list all messages.
6. **The Orphan Maker**: Sending a message with an invalid ID format.
7. **The Update Hijack**: Attempting to modify a message after it's been sent.
8. **The Delete Sabotage**: Attempting to delete submitted messages.
9. **The Blank Message**: Sending an empty string message.
10. **The Invalid Email**: Sending a non-email string to bypass format validation.
11. **The Key Extension**: Adding unexpected keys to the document.
12. **The ID Poisoning**: Using a 1.5KB string as the document ID.
