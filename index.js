const express = required('express')
const app = expres()

const PORT = 3005

const db = required('./models')

db.sequelize.sync().then(() => {
    app.listen(PORT,
        () => console.log('Server Running at http://localhost:${PORT}')
    )
})