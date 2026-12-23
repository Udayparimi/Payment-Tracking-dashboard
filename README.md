# Payment ledger

**Can the front desk reconcile several payments against one booking?** A single-page ledger groups payments by booking. Unique payment IDs prevent accidental duplicate entries. Search and method filters recalculate the count, total, maximum and average.

<a href="docs/review/desktop.webp"><img width="75%" src="docs/review/desktop.webp" alt="Payment form with a new empty ledger"></a> <a href="docs/review/mobile.webp"><img width="22%" src="docs/review/mobile.webp" alt="A saved sample payment updates the ledger"></a>

*Empty ledger on desktop and a saved sample payment on mobile · [Desktop](docs/review/desktop.webp) · [Mobile](docs/review/mobile.webp)*

## How it works

The form parses rupees into integer paise. JavaScript checks each ID and stores entries in tab-scoped session storage. A filtered view feeds the rows and all four summary values.

## Run locally

Use a modern browser and Python 3. From the repository root run the following. There is no build or database setup.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/index.html`. Use a fresh tab for each demo.

## Try it and verify

1. Add two payments for the same booking using different payment methods and unique IDs.
2. Search by booking ID and choose a method. All four summary figures should follow the visible rows.
3. Try a duplicate payment ID. The ledger should reject it without changing the total.
4. Clear both filters and delete a row. Confirm the count and average update.

## Privacy and persistence

Use fictional records. Closing the tab can discard the session. Browser storage provides no access control. Keep any downloaded reports private. There are no server accounts or durable guest records to back up. Git stores the source. Retain an independent copy of any approved exports.

**Next step** · Add tests for fractional amounts, rejected duplicates and a restored tab.

### Media and license

The screenshots show this project running locally. Dependencies retain their own licenses. No standalone project license is included. Ask the author before redistribution.
