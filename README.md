# Payment ledger

Open `index.html` in a browser or run `python -m http.server 8000 --bind 127.0.0.1` in this folder. Use sample bookings only. The ledger uses tab-scoped session storage and does not read previous local-storage records.

## Try the workflow

1. Add two payments for the same booking using different payment methods and unique IDs.
2. Search by booking ID and choose a method. All four summary figures should follow the visible rows.
3. Try a duplicate payment ID. The ledger should reject it without changing the total.
4. Clear both filters and delete a row. Confirm the count and average update.

The ledger stores amounts as integer paise and formats them in Indian rupees. Closing the tab ends the session.
