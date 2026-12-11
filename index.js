
const express = require('express');
require('dotenv').config();
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Keep your private app token in .env. Never put it in GitHub.
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;

const CUSTOM_OBJECT_URL =
    'https://api.hubapi.com/crm/v3/objects/2-273403146';

const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// ROUTE 1 - Homepage: retrieve Gaming Collections records
app.get('/', async (req, res) => {
    try {
        if (!PRIVATE_APP_ACCESS) {
            return res.status(500).send('HubSpot access token is missing.');
        }

        const response = await axios.get(CUSTOM_OBJECT_URL, {
            headers,
            params: {
                properties: 'name,platform,genre',
                limit: 100
            }
        });

        res.render('homepage', {
            title: 'Gaming Collections | HubSpot Practicum',
            data: response.data.results
        });

    } catch (error) {
        console.error(
            'Error retrieving Gaming Collections:',
            error.response?.data || error.message
        );
        res.status(500).send('Unable to retrieve Gaming Collections.');
    }
});

// ROUTE 2 - Display the custom object form
app.get('/update-cobj', (req, res) => {
    res.render('updates', {
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
    });
});

// ROUTE 3 - Create a new Gaming Collection record
app.post('/update-cobj', async (req, res) => {
    try {
        if (!PRIVATE_APP_ACCESS) {
            return res.status(500).send('HubSpot access token is missing.');
        }

        const newRecord = {
            properties: {
                name: req.body.name,
                platform: req.body.platform,
                genre: req.body.genre
            }
        };

        await axios.post(CUSTOM_OBJECT_URL, newRecord, { headers });

        res.redirect('/');

    } catch (error) {
        console.error(
            'Error creating Gaming Collection:',
            error.response?.data || error.message
        );
        res.status(500).send('Unable to create the Gaming Collection record.');
    }
});

// Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));
