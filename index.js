import { JSDOM } from 'jsdom';
import fs from 'fs';

// const year = 2023;
// const zipcode = '5624jt';
// const number = 36;
//
// const url = 'https://www.mijnafvalwijzer.nl/nl/';
// const req = await fetch(`${url}${zipcode}/${number}/`);
//
// const res = await req.text();

// for testing: read from local file
const res = fs.readFileSync(__dirname + './De Afvalwijzer - Roosenburgstraat 38 5624jt EINDHOVEN.html');
const dom = new JSDOM(res);

const $month = dom.window.document.querySelector('#april-2023');
const $events = $month.querySelectorAll('table');

const events = [...$events].map($event => {
    const $date = $event.querySelector('.span-line-break');
    const $name = $event.querySelector('.afvaldescr');
    const date = new Date(Date.parse($date.textContent));

    return {
        date,
        name: $name.textContent,
    }
});

console.log(events);
export { events };
// console.log(dom.window.document.querySelectorAll('#april-2023 .span-line-break'));
