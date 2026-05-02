export type EventItem = {
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
};

export const events: EventItem[] = [
    {
        image: '/images/event1.png',
        title: 'React Conf 2026',
        slug: 'react-conf-2026',
        location: 'Las Vegas, NV',
        date: 'June 12-13, 2026',
        time: '9:00 AM - 5:00 PM',
    },
    {
        image: '/images/event2.png',
        title: 'Vue.js London 2026',
        slug: 'vue-js-london-2026',
        location: 'London, UK',
        date: 'May 15, 2026',
        time: '10:00 AM - 6:00 PM',
    },
    {
        image: '/images/event3.png',
        title: 'Angular Connect 2026',
        slug: 'angular-connect-2026',
        location: 'London, UK',
        date: 'September 20, 2026',
        time: '9:00 AM - 5:00 PM',
    },
    {
        image: '/images/event4.png',
        title: 'JSConf US 2026',
        slug: 'jsconf-us-2026',
        location: 'San Francisco, CA',
        date: 'August 10-11, 2026',
        time: '8:00 AM - 6:00 PM',
    },
    {
        image: '/images/event5.png',
        title: 'PyCon US 2026',
        slug: 'pycon-us-2026',
        location: 'Pittsburgh, PA',
        date: 'May 15-23, 2026',
        time: 'Various',
    },
    {
        image: '/images/event6.png',
        title: 'Google I/O 2026',
        slug: 'google-io-2026',
        location: 'Mountain View, CA',
        date: 'May 14-16, 2026',
        time: '9:00 AM - 5:00 PM',
    },
];
