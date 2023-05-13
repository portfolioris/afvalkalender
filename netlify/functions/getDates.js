import { events } from "../../index";

// import all from '../../index.js';
// console.log(events());

const handler = async function (event, context) {
    const fetchedEvents = await events();
    // console.log(await events());
    // const eee = await events;
    let response = `
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Portfolioris//NONSGML Afvalkalender v1.0//NL
`;
    fetchedEvents.forEach((event) => {
        response += `
BEGIN:VEVENT
UID:20230610T172345Z-AF23B2@example.com
DTSTAMP:20230610T172345Z
DTSTART:20230406
DTEND:20230406
SUMMARY:Oud papier
END:VEVENT
        `;
    })

    response += `
END:VCALENDAR
`;
    // your server-side functionality
    return {
        statusCode: 200,
        body: response,
    };
};

export { handler };
