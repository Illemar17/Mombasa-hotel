const express = require("express");
const cors = require("cors");
const db = require("./db");
const multer = require("multer");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads");

    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() + "-" + file.originalname
        );

    }

});

const upload = multer({
    storage: storage
});




// HOME ROUTE

app.get("/", (req, res) => {

    res.send("Mombasa Hotel backend is running");

});


// GET ALL HOTELS

app.get("/hotels", (req, res) => {

    const sql = "SELECT * FROM hotels";

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);

            return res.status(500).json(err);

        }

        res.json(result);

    });

});


// OWNER SIGNUP

app.post("/owner-signup", (req, res) => {

    const {
        fullname,
        email,
        phone,
        password
    } = req.body;

    const sql = `
        INSERT INTO owners
        (fullname, email, phone, password)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [fullname, email, phone, password],
        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json(err);

            }

            res.json({
                success: true,
                message: "Owner registered successfully"
            });

        }
    );

});


// OWNER LOGIN

app.post("/owner-login", (req, res) => {

    const {
        email,
        password
    } = req.body;

    const sql = `
        SELECT *
        FROM owners
        WHERE email = ?
        AND password = ?
    `;

    db.query(
        sql,
        [email, password],
        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json(err);

            }

            if (result.length > 0) {

                res.json({
                    success: true
                });

            } else {

                res.json({
                    success: false
                });

            }

        }
    );

});


app.post("/client-signup", (req, res) => {

    const {

        fullname,
        email,
        phone,
        password

    } = req.body;

    const sql = `
        INSERT INTO clients
        (fullname, email, phone, password)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            fullname,
            email,
            phone,
            password
        ],

        (err, result) => {

            if(err){

                console.log(err);

                return res
                .status(500)
                .json(err);

            }

            res.json({
                success: true
            });

        }
    );

});


app.post("/client-login", (req, res) => {

    const {

        email,
        password

    } = req.body;

    const sql = `
        SELECT *
        FROM clients
        WHERE email = ?
        AND password = ?
    `;

    db.query(
        sql,
        [
            email,
            password
        ],

        (err, result) => {

            if(err){

                console.log(err);

                return res
                .status(500)
                .json(err);

            }

            if(result.length > 0){

                res.json({
                    success: true
                });

            }else{

                res.json({
                    success: false
                });

            }

        }
    );

});





// ADD HOTEL

app.post("/add-hotel", (req, res) => {

    const {

        name,
        location,
        rooms,
        beds,
        tv,
        cooker,
        price,
        description,
        phone,
        availability,
        image,
        images,
        owneremail
        


    } = req.body;



    const checkSql = `
    SELECT *
    FROM hotels
    WHERE name = ?
    AND owneremail = ?
`;

db.query(

    checkSql,

    [
        name,
        owneremail
    ],

    (err, result) => {

        if(result.length > 0){

            return res.json({

                success: false,

                message:
                "Hotel already exists"

            });

        }




    const sql = `
        INSERT INTO hotels
        (
            name,
            location,
            rooms,
            beds,
            tv,
            cooker,
            price,
            description,
            phone,
            availability,
            image,
            images,
            owneremail

        )
        VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            name,
            location,
            rooms,
            beds,
            tv,
            cooker,
            price,
            description,
            phone,
            availability,
            image,
            images,
            owneremail

        ],
        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json(err);

            }

            res.json({
                success: true,
                message: "Hotel added successfully"
            });

        }
    );
    }
);

});



app.post(
    "/upload-image",
    upload.fields([

    {
        name: "image",
        maxCount: 1
    },

    {
        name: "images",
        maxCount: 10
    }

]),

    (req, res) => {

        /*

        if (!req.file) {

            return res.status(400).json({
                message: "No file uploaded"
            });

        }

        res.json({

            success: true,

            filename: req.file.filename

        });
        */

        if (!req.files) {

    return res.status(400).json({
        message: "No files uploaded"
    });

}


const mainImage =

req.files.image

? req.files.image[0].filename

: null;

const extraImages =

req.files.images

? req.files.images.map(
    file => file.filename
)

: [];

res.json({

    success: true,

    filename: mainImage,

    images: extraImages

});




    }
);




app.post("/book-hotel", (req, res) => {

    const {

        hotel_id,
        customer_name,
        customer_email,
        customer_phone,
        check_in,
        check_out

    } = req.body;

    const checkSql = `
        SELECT *
        FROM bookings
        WHERE hotel_id = ?
        AND customer_email = ?
    `;

    db.query(

        checkSql,

        [
            hotel_id,
            customer_email
        ],

        (err, result) => {

            if(err){

                console.log(err);

                return res
                .status(500)
                .json(err);

            }

            if(result.length > 0){

                return res.json({

                    success: false,

                    message:
                    "Already booked this hotel"

                });

            }

            const sql = `
                INSERT INTO bookings
                (
                    hotel_id,
                    customer_name,
                    customer_email,
                    customer_phone,
                    check_in,
                    check_out
                )
                VALUES
                (?, ?, ?, ?, ?, ?)
            `;

            db.query(

                sql,

                [
                    hotel_id,
                    customer_name,
                    customer_email,
                    customer_phone,
                    check_in,
                    check_out
                ],

                (err, result) => {

                    if(err){

                        console.log(err);

                        return res
                        .status(500)
                        .json(err);

                    }

                    res.json({
                        success: true
                    });

                }

            );

        }

    );

});



/*
app.post("/book-hotel", (req, res) => {

    const {

        hotel_id,
        customer_name,
        customer_email,
        customer_phone,
        check_in,
        check_out

    } = req.body;

    const sql = `
        INSERT INTO bookings
        (
            hotel_id,
            customer_name,
            customer_email,
            customer_phone,
            check_in,
            check_out
        )
        VALUES
        (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            hotel_id,
            customer_name,
            customer_email,
            customer_phone,
            check_in,
            check_out
        ],
        (err, result) => {

            if(err){

                console.log(err);

                return res
                .status(500)
                .json(err);

            }

            res.json({
                success: true
            });

        }
    );

});

*/



app.get("/bookings", (req, res) => {

    const sql = `
        SELECT *
        FROM bookings
        ORDER BY id DESC
    `;

    db.query(sql, (err, result) => {

        if(err){

            console.log(err);

            return res
            .status(500)
            .json(err);

        }

        res.json(result);

    });

});


app.put("/accept-booking/:id", (req, res) => {

    const bookingId = req.params.id;

    const sql = `
        UPDATE bookings
        SET status = 'Accepted'
        WHERE id = ?
    `;

    db.query(
        sql,
        [bookingId],
        (err, result) => {

            if(err){

                console.log(err);

                return res
                .status(500)
                .json(err);

            }

            res.json({
                success: true
            });

        }
    );

});



app.put("/reject-booking/:id", (req, res) => {

    const bookingId = req.params.id;

    const sql = `
        UPDATE bookings
        SET status = 'Rejected'
        WHERE id = ?
    `;

    db.query(
        sql,
        [bookingId],
        (err, result) => {

            if(err){

                console.log(err);

                return res
                .status(500)
                .json(err);

            }

            res.json({
                success: true
            });

        }
    );

});


app.put("/update-hotel/:id", (req, res) => {

    const hotelId = req.params.id;

    const {

        name,
        location,
        availability,
        image,
        images

    } = req.body;

    const sql = `
        UPDATE hotels
        SET name = ?,
            location = ?,
            availability = ?,
            image = COALESCE(?, image),
             images = COALESCE(?, images)
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            name,
            location,
            availability,
            image,
            images,
            hotelId
        ],

        (err, result) => {

            if(err){

                console.log(err);

                return res
                .status(500)
                .json(err);

            }

            res.json({
                success: true
            });

        }
    );

});


app.delete("/delete-hotel/:id", (req, res) => {

    const hotelId = req.params.id;

    const sql = `
        DELETE FROM hotels
        WHERE id = ?
    `;

    db.query(
        sql,
        [hotelId],

        (err, result) => {

            if(err){

                console.log(err);

                return res
                .status(500)
                .json(err);

            }

            res.json({
                success: true
            });

        }
    );

});


app.delete("/delete-booking/:id", (req, res) => {

    const bookingId = req.params.id;

    const sql = `
        DELETE FROM bookings
        WHERE id = ?
    `;

    db.query(
        sql,
        [bookingId],

        (err, result) => {

            if(err){

                console.log(err);

                return res
                .status(500)
                .json(err);

            }

            res.json({
                success: true
            });

        }
    );

});





const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});