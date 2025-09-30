import { Request, Response } from "express";
import redis_client from "../configs/redis.config";

export const createEvent = async (req: Request, res: Response) => {
  try {
    const { eventType, recipientId, data } = req.body;
    if (eventType === "create_token") {
      let event = {
        type: "CreateToken",
        data,
      };
      await redis_client.publish(`${eventType}`, JSON.stringify(event));
    }
    const token = await fetch("http://127.0.0.1:5000/create_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        service: "fetch-user",
        ttl_secs: 900,
      }),
    });
    const Tdata = await token.json();
    const res = await fetch(
      `http://127.0.0.1:4000/service/v1/users-service/${recipientId}`,
      {
        headers: {
          Authorization: `Bearer ${Tdata.data.token}`,
          
        },
      }
    );
    const user = await res.json();
    console.log({
      Tdata,
      user,
    });
    // const event = [];
    // const newEvent = {
    //   id: event.length + 1,
    //   eventType,
    //   recipientId,
    //   data,
    // };
    // event.push(newEvent);
    // await redis_client.publish(`${eventType}`, JSON.stringify(event));
    // res.status(201).json({
    //   message: "Event Created",
    // });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error,
    });
  }
};
