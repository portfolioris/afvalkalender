import { events } from '../../index';

const formatDate = (date) => {
	return `${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date
		.getDate()
		.toString()
		.padStart(2, '0')}`;
};

const formatDateTime = (date) => {
	return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
};

const handler = async function (event, context) {
	const fetchedEvents = await events();
	// console.log(fetchedEvents);
	// const eee = await events;
	let response = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Portfolioris//NONSGML Afvalkalender v1.0//NL
`;
	fetchedEvents.forEach((event) => {
		const startDate = event.date;
		const endDate = new Date(startDate);
		endDate.setDate(startDate.getDate() + 1);

		const nameSlug = event.name.toLowerCase().replace(/[^a-z0-9]/g, '');
		const uid = `${startDate.toISOString().split('T')[0]}-${nameSlug}@afvalkalender`;

		response += `BEGIN:VEVENT
UID:${uid}
DTSTAMP:${formatDateTime(new Date())}
DTSTART;VALUE=DATE:${formatDate(startDate)}
DTEND;VALUE=DATE:${formatDate(endDate)}
SUMMARY:${event.name}
END:VEVENT
`;
	});

	response += `END:VCALENDAR`;
	// your server-side functionality
	return {
		statusCode: 200,
		body: response,
		headers: {
			'Content-Type': 'text/calendar'
		}
	};
};

export { handler };
