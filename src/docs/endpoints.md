# API Endpoints Documentation

## Families
- `GET /api/families` - Retrieve list of families
- `POST /api/families` - Create a new family
- `GET /api/families/{id}` - Retrieve family details
- `PUT /api/families/{id}` - Update family details
- `DELETE /api/families/{id}` - Delete a family

## Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

## Dinner Schedule
- `GET /api/dinnerschedule/{familyId}` - Retrieve dinner schedule for a family
- `POST /api/dinnerschedule` - Add dinner schedule

## Chores
- `GET /api/chores/{familyId}` - Retrieve chores for a family
- `POST /api/chores` - Add a new chore
- `PUT /api/chores/{choreId}` - Update chore status

## Pocket Money
- `GET /api/pocketmoney/{userId}` - Retrieve pocket money transactions
- `POST /api/pocketmoney` - Add pocket money transaction

## Calendar
- `GET /api/calendar/{familyId}` - Retrieve family calendar events
- `POST /api/calendar` - Add calendar event