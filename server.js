import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
})

app.post('/submit', (req, res) => {
    const { companyName, industry, website, Hname, Hrole, Hemail, Hlinkedin } = req.body;
    
    const newEntry = {
        nameOfCompany: companyName,
        industryIn: industry,
        websiteOfCompany: website,
        contact_info: {
            name: Hname,
            role: Hrole,
            email: Hemail,
            linkedin: Hlinkedin,
        }
    }
    
    let dataEntry = [];
    
    if (fs.existsSync('data.json')) {
        const fileContent = fs.readFileSync('data.json', 'utf-8');
        dataEntry = JSON.parse(fileContent);
    }

    dataEntry.push(newEntry);

    fs.writeFileSync('data.json', JSON.stringify(dataEntry, null, 2));
    
    console.log('Data saved sucessfully');

    res.redirect('/');
})

app.listen(PORT, () => {
    console.log("port is running")
})