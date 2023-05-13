import cheerio from 'cheerio';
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
const res = fs.readFileSync('./dummy.html');
const $ = cheerio.load(res);

const $month = $('#april-2023');
const $events = $('table', $month);

const events = $events.map((i, $event) => {
    const $date = $('.span-line-break', $event);
    const $name = $('.afvaldescr', $event);
    const date = new Date(Date.parse($date.text()));
    return {
        date,
        name: $name.text(),
    }
}).get();

export { events };
