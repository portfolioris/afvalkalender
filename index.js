import cheerio from 'cheerio';
import fetch from 'node-fetch';
/*
// import fs from 'fs';

// const year = 2023;
// const zipcode = '5624jt';
// const number = 36;
//
// const url = 'https://www.mijnafvalwijzer.nl/nl/';
// const req = await fetch(`${url}${zipcode}/${number}/`);

    const url = 'https://lustrous-klepon-e7b6fc.netlify.app/dummy.html';
    const res = await fetch(url);


// for testing: read from local file
// const res = fs.readFileSync('./dummy.html');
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

    const events2 = () => {
        return 'foo';
    }

export { events2 };
*/
 export const events = async () => {
     const url = 'https://lustrous-klepon-e7b6fc.netlify.app/dummy.html';
     const res = await fetch(url);
     const html = await res.text();
     const $ = cheerio.load(html);

     const $month = $('#april-2023');
     const $events = $('table', $month);

     const events = $events.map((i, $event) => {
         const $date = $('.span-line-break', $event);
         const $name = $('.afvaldescr', $event);
         const date = new Date(Date.parse($date.text() + ' 2023 12:00:00'));

         console.log($date.text())

         return {
             date,
             name: $name.text(),
         }
     }).get();

    return events;
 };
