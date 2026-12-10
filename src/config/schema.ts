export const CHINOOK_SCHEMA = `
Database: Chinook (Music Store)

Tables and their columns:

1. Artist (ArtistId PK, Name)
2. Album (AlbumId PK, Title, ArtistId FK)
3. Track (TrackId PK, Name, AlbumId FK, MediaTypeId FK, GenreId FK, Composer, Milliseconds, Bytes, UnitPrice)
4. Genre (GenreId PK, Name)
5. MediaType (MediaTypeId PK, Name)
6. Customer (CustomerId PK, FirstName, LastName, Company, Address, City, State, Country, PostalCode, Phone, Fax, Email, SupportRepId FK)
7. Employee (EmployeeId PK, LastName, FirstName, Title, ReportsTo, BirthDate, HireDate, Address, City, State, Country, PostalCode, Phone, Fax, Email)
8. Invoice (InvoiceId PK, CustomerId FK, InvoiceDate, BillingAddress, BillingCity, BillingState, BillingCountry, BillingPostalCode, Total)
9. InvoiceLine (InvoiceLineId PK, InvoiceId FK, TrackId FK, UnitPrice, Quantity)
10. Playlist (PlaylistId PK, Name)
11. PlaylistTrack (PlaylistId FK, TrackId FK)

Relationships:
- Artist → has many Albums
- Album → has many Tracks
- Track → belongs to Genre & MediaType
- Customer → has many Invoices
- Invoice → has many InvoiceLines → each links to a Track`;