import { events } from "../../index";

const formatDate = (date) => {
    return `${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}`;
}
const handler = async function (event, context) {
    const fetchedEvents = await events();
    // console.log(fetchedEvents);
    // const eee = await events;
    let response = `
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Portfolioris//NONSGML Afvalkalender v1.0//NL
`;
    fetchedEvents.forEach((event) => {
        response += `BEGIN:VEVENT
UID:${event.date.toISOString()}@afvalkalender
DTSTAMP:${formatDate(event.date)}T000000
DTSTART:${formatDate(event.date)}
DTEND:${formatDate(event.date)}
SUMMARY:${event.name}
END:VEVENT
`;
    })

    response += `END:VCALENDAR`;
    // your server-side functionality
    return {
        statusCode: 200,
        body: response,
        headers: {
            'Content-Type': 'text/calendar',
        }
    };
};

export { handler };
