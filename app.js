import "dotenv/config";
import db from './database/connection.js';
import express from 'express';

const app = express();

app.use(express.static("public"));

import pagesRouter from './routers/pagesRouter.js';
app.use(pagesRouter);



import http from 'http';

const server = http.createServer(app);

import { Server } from 'socket.io';

const io = new Server(server);

io.on("connection", (socket) => {

    console.log("A socket connected", socket.id);

    socket.on("client-sent-forum", async (data) => {
        console.log(data);

        await db.forum_names.insertOne({ name: data.data });
        io.emit("server-sent-forum", data);

    });

    socket.on("disconnect", () => {
        console.log("Socket left with id", socket.id);
    });

});

const PORT = process.env.PORT ?? 8080;


server.listen(PORT, () => {
    console.log("Server is running on port", PORT);
});
