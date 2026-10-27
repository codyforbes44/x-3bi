# Clear the two Therabot clicks

## What changes
- Permanently delete the 2 saved Therabot clicks. All other click counts (11 current products) stay exactly as they are. There's no Therabot revenue to remove.

## Technical details
- One-off data change: `delete from resource_clicks where slug = 'therabot';`
- Check afterwards: no `therabot` rows left, other product counts unchanged.
- No code, page, or image changes.
