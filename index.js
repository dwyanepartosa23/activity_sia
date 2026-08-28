const app = require('express')

const server = app()
const PORT = 2523;
const HOSTNAME = '0.0.0.0'
server.listen(PORT, HOSTNAME, () => {
    console.log('Server is running ${HOSTNAME}:${PORT}');
})

server.get('/', (req, res)=>{
    return res.json({
        lastnanme: 'Partosa',
        firstname: 'Dwyane Rasheed',
        middleinitial: 'A.', 
    })
})
