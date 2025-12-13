/*==================================================
/database/utils/seedDB.js

It seeds the database with several initial students and campuses.
==================================================*/
const { Campus, Student } = require('../models');  // Import database models

// Seed database
const seedDB = async () => {
	// Create a new campus
	const dummy_campus = await Campus.create({
		name: "Hunter College",
		address: "695 Park Ave, New York, NY 10065",
		description: "This is a school in New York, New York."
	});

	// Create a new campus
	const dummy_campus2 = await Campus.create({
		name: "Queens College",
		address: "65-30 Kissena Blvd, Queens, NY 11367",
		description: "This is a school in Queens, New York."
	});

	// Create a new campus
	const dummy_campus3 = await Campus.create({
		name: "Brooklyn College",
		address: "2900 Bedford Ave, Brooklyn, NY 11210",
		description: "This is a school in Brooklyn, New York."
	});

	/*
	--------------------------------------------------
	NOTE:
	We intentionally do NOT seed students here.

	Reason:
	- Student.email is required (not allow null/empty)
	- Students should be added through the front-end
	  "Add Student" form, not hard-coded in seed data

	This ensures:
	- Backend starts correctly
	- API endpoints work
	- Frontend can test full CRUD functionality
	--------------------------------------------------
	*/
}

// Export the database seeding function
module.exports = seedDB;
